import "server-only";
import { createHash } from "node:crypto";
import { isIP } from "node:net";
import { MongoServerError } from "mongodb";
import { OperationError, reject, tables } from "../db";
import { failure } from "./request";

export const digest = (value: string) =>
  createHash("sha256").update(value).digest("hex");
export function clientAddress(request: Request) {
  const address =
    process.env.VERCEL === "1" ? request.headers.get("x-vercel-forwarded-for") : null;
  return address && isIP(address) ? address : "shared";
}
export async function throttle(
  scope: string,
  key: string,
  max: number,
  windowMinutes = 1,
) {
  const span = 60000 * windowMinutes;
  const period = Math.floor(Date.now() / span);
  const { limits } = await tables();
  const now = new Date((period + 1) * span);
  const bucket = await limits.findOneAndUpdate(
    { _id: scope + ":" + period + ":" + digest(key) },
    { $inc: { count: 1 }, $setOnInsert: { expiresAt: now } },
    { upsert: true, returnDocument: "after" },
  );
  if (!bucket || bucket.count > max) reject(429, "RATE_LIMITED");
}
export const success = (data: unknown, status = 200) =>
  Response.json(
    { success: true, data },
    { status, headers: { "Cache-Control": "no-store" } },
  );
export function operationFailure(error: unknown) {
  if (error instanceof OperationError) return failure(error.status, error.message);
  if (error instanceof MongoServerError && error.code === 11000)
    return failure(409, "CONFLICT");
  console.error(JSON.stringify({ event: "operations.unavailable" }));
  return failure(503, "UNAVAILABLE");
}
