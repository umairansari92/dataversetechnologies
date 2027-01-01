import "server-only";
import { z } from "zod";
import { inquiryStates } from "@/lib/cms";
import { authorizedWrite } from "../security/owner";
import { reject, logEvent } from "../db";
import { deliver, deliveryLimit } from "../integrations/notifications";
const action = z.discriminatedUnion("action", [
  z.strictObject({
    action: z.literal("update"),
    revision: z.int().positive(),
    note: z
      .string()
      .normalize()
      .trim()
      .max(1200)
      .refine(
        (note) =>
          note.isWellFormed() &&
          !/[\p{Cc}\p{Bidi_Control}]/u.test(note.replaceAll("\n", "")),
      ),
    status: z.enum(inquiryStates),
  }),
  z.strictObject({ action: z.literal("retry") }),
]);
export async function manageLead(id: string, input: unknown, token?: string) {
  const parsed = action.safeParse(input);
  if (!parsed.success || !z.uuid().safeParse(id).success)
    reject(422, "VALIDATION_ERROR");
  const change = parsed.data;
  await authorizedWrite(token, "inquiries", async (records, session, actorId) => {
    const lead = await records.leads.findOne({ _id: id }, { session });
    if (!lead) reject(404, "NOT_FOUND");
    if (change.action === "retry") {
      const delivery = await records.deliveries.findOne(
        {
          _id: id,
          status: { $in: ["pending", "failed"] },
          attempts: { $lt: deliveryLimit },
        },
        { session },
      );
      if (!delivery || lead.status === "SPAM") reject(409, "RETRY_UNAVAILABLE");
      await logEvent(actorId, "notification.retry", id, session);
      return;
    }
    const now = new Date();
    const result = await records.leads.updateOne(
      { _id: id, revision: change.revision },
      {
        $set: { status: change.status, updatedAt: now },
        $inc: { revision: 1 },
        ...(change.note
          ? { $push: { notes: { text: change.note, at: now, actorId } } }
          : {}),
      },
      { session },
    );
    if (!result.matchedCount) reject(409, "STALE_RECORD");
    if (change.note) await logEvent(actorId, "inquiry.note", id, session);
    if (lead.status !== change.status)
      await logEvent(actorId, "inquiry." + change.status.toLowerCase(), id, session);
  });
  if (change.action === "retry" && !(await deliver(id, undefined, true)))
    reject(503, "DELIVERY_UNCONFIRMED");
}
