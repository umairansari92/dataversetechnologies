import "server-only";
import { randomUUID } from "node:crypto";
import { MongoServerError } from "mongodb";
import { digest, throttle } from "../bff/operations";
import { reject, tables, transaction } from "../db";
import { acceptsInquiries } from "../config";
import { parseInquiry } from "./inquiries";

export async function recordInquiry(candidate: unknown, address: string) {
  if (!acceptsInquiries()) reject(503, "UNAVAILABLE");
  const inquiry = parseInquiry(candidate);
  if (!inquiry || (inquiry.description.match(/https?:\/\//gi)?.length ?? 0) > 5)
    reject(422, "VALIDATION_ERROR");
  const { fullName, email, mobileNumber, company, interest, budget, description } =
    inquiry;
  await throttle("lead-address", address, 10, 10);
  await throttle("lead-sender", email.toLowerCase(), 4, 10);
  const fingerprint = digest(
    JSON.stringify([
      email.toLowerCase(),
      fullName,
      mobileNumber,
      company,
      interest,
      budget,
      description,
    ]),
  );
  const now = new Date(),
    id = randomUUID();
  try {
    return await transaction(async (records, session) => {
      await records.duplicates.deleteOne(
        { _id: fingerprint, expiresAt: { $lte: now } },
        { session },
      );
      await records.duplicates.insertOne(
        { _id: fingerprint, expiresAt: new Date(now.getTime() + 600000) },
        { session },
      );
      const preferences = await records.settings.findOne(
        { _id: "default" },
        { session },
      );
      const stamp = { _id: id, createdAt: now, updatedAt: now };
      await records.leads.insertOne(
        {
          ...stamp,
          fullName,
          email,
          mobileNumber,
          company,
          interest,
          budget,
          description,
          source: "website",
          status: "NEW",
          revision: 1,
          notes: [],
        },
        { session },
      );
      await records.deliveries.insertOne(
        {
          ...stamp,
          status: preferences?.notifications === false ? "disabled" : "pending",
          attempts: 0,
          nextAttempt: now,
        },
        { session },
      );
      return id;
    });
  } catch (error) {
    if (
      error instanceof MongoServerError &&
      error.code === 11000 &&
      (await (await tables()).duplicates.findOne({ _id: fingerprint }))
    )
      return null;
    throw error;
  }
}
