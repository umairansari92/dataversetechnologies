import "server-only";
import { z } from "zod";
import { mailConfig } from "../config.ts";
import { tables } from "../db/index.ts";
import type { Lead } from "../db/models.ts";

function message(lead: Lead) {
  const site = process.env.NEXT_PUBLIC_SITE_URL;
  return [
    "New project inquiry",
    lead.createdAt.toISOString(),
    "",
    "Name: " + lead.fullName,
    "Business email: " + lead.email,
    lead.mobileNumber && "Mobile: " + lead.mobileNumber,
    lead.company && "Company: " + lead.company,
    "Service: " + lead.interest,
    "Budget: " + (lead.budget || "Not specified"),
    "",
    lead.description,
    "",
    site && /^https:\/\/[\w.-]+\/?$/.test(site)
      ? new URL("/admin/inquiries/" + lead._id, site).href
      : "",
  ].join("\n");
}
export async function sendNotification(lead: Lead) {
  const config = mailConfig();
  if (!config.success) throw new Error("Email not configured");
  const { key, from, to } = config.data;
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    redirect: "error",
    cache: "no-store",
    signal: AbortSignal.timeout(6500),
    headers: {
      Authorization: "Bearer " + key,
      "Content-Type": "application/json",
      "Idempotency-Key": "inquiry/" + lead._id,
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: "New Project Inquiry | DataVerse Technologies",
      text: message(lead),
    }),
  });
  if (!response.ok) throw new Error("Email provider rejected notification");
  return z.object({ id: z.uuid() }).parse(await response.json()).id;
}
export const deliveryLimit = 5;
const windowMs = 23 * 3600000;
export async function deliver(id: string, send = sendNotification, manual = false) {
  const { leads, deliveries } = await tables();
  const now = new Date();
  const delivery = await deliveries.findOneAndUpdate(
    {
      _id: id,
      attempts: { $lt: deliveryLimit },
      $or: [
        {
          status: { $in: ["failed", "pending"] },
          ...(manual ? {} : { nextAttempt: { $lte: now } }),
        },
        { status: "sending", nextAttempt: { $lte: now } },
      ],
    },
    {
      $set: {
        status: "sending",
        updatedAt: now,
        nextAttempt: new Date(now.getTime() + 60000),
      },
    },
    { returnDocument: "after" },
  );
  if (!delivery) return false;
  const claim = { _id: id, status: "sending" as const, updatedAt: now };
  const finish = async (
    status: "failed" | "sent" | "uncertain" | "disabled",
    providerId?: string,
  ) => {
    await deliveries.updateOne(claim, {
      $set: {
        status,
        updatedAt: new Date(),
        nextAttempt: new Date(Date.now() + 60000 * 4 ** delivery.attempts),
        ...(providerId ? { providerId } : {}),
      },
    });
  };
  if (
    delivery.firstAttemptAt &&
    now.getTime() - delivery.firstAttemptAt.getTime() >= windowMs
  ) {
    await finish("uncertain");
    return false;
  }
  const lead = await leads.findOne({ _id: id });
  if (!lead || lead.status === "SPAM") {
    await finish("disabled");
    return false;
  }
  if (send === sendNotification && !mailConfig().success) {
    await finish("failed");
    return false;
  }
  const reservation = await deliveries.updateOne(claim, {
    $inc: { attempts: 1 },
    $set: { lastAttemptAt: now, firstAttemptAt: delivery.firstAttemptAt ?? now },
  });
  if (!reservation.matchedCount) return false;
  try {
    const providerId = await send(lead);
    await finish("sent", providerId);
    return true;
  } catch {
    await finish(delivery.attempts + 1 >= deliveryLimit ? "uncertain" : "failed");
    return false;
  }
}
export async function drainNotifications() {
  // Do not loop over records when no provider is configured.
  if (!mailConfig().success) return;
  const { deliveries } = await tables();
  await deliveries.updateMany(
    {
      status: "sending",
      attempts: { $gte: deliveryLimit },
      nextAttempt: { $lte: new Date() },
    },
    { $set: { status: "uncertain", updatedAt: new Date() } },
  );
  const due = await deliveries
    .find({
      status: { $in: ["pending", "failed", "sending"] },
      nextAttempt: { $lte: new Date() },
      attempts: { $lt: deliveryLimit },
    })
    .sort({ nextAttempt: 1 })
    .limit(10)
    .toArray();
  for (let offset = 0; offset < due.length; offset += 2) {
    await Promise.all(due.slice(offset, offset + 2).map((item) => deliver(item._id)));
  }
}
