import { timingSafeEqual } from "node:crypto";
import { drainNotifications } from "@/server/integrations/notifications";
import { cleanAssets } from "@/server/services/cleanup";
import { failure } from "@/server/bff/request";
import { operationFailure, success } from "@/server/bff/operations";
export const maxDuration = 60;
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  const actual = Buffer.from(request.headers.get("authorization") ?? "");
  const expected = Buffer.from("Bearer " + secret);
  if (
    !secret ||
    secret.length < 32 ||
    expected.length !== actual.length ||
    !timingSafeEqual(actual, expected)
  )
    return failure(401, "DENIED");
  try {
    await Promise.all([drainNotifications(), cleanAssets()]);
    return success({ processed: true });
  } catch (error) {
    return operationFailure(error);
  }
}
