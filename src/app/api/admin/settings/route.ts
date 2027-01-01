import type { NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import { mutate } from "@/server/bff/admin";
import { success } from "@/server/bff/operations";
import { preferences } from "@/lib/cms";
import { authorizedWrite } from "@/server/security/owner";
import { reject, logEvent } from "@/server/db";
export function POST(request: NextRequest) {
  return mutate(request, "settings", async (body, token) => {
    const parsed = preferences.safeParse(body);
    if (!parsed.success) reject(422, "VALIDATION_ERROR");
    await authorizedWrite(token, "settings", async (records, session, actorId) => {
      const now = new Date();
      await records.settings.updateOne(
        { _id: "default" },
        { $set: { ...parsed.data, updatedAt: now }, $setOnInsert: { createdAt: now } },
        { session, upsert: true },
      );
      await logEvent(actorId, "settings.updated", "default", session);
    });
    revalidatePath("/");
    return success({ updated: true });
  });
}
