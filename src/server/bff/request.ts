import "server-only";
import { isIP } from "node:net";
import { siteConfig } from "@/lib/site-config";

const counters = new Map<string, { count: number; until: number }>();
export function limited(request: Request, scope: string, limit: number) {
  const address =
    process.env.VERCEL === "1" ? request.headers.get("x-vercel-forwarded-for") : null;
  const key = scope + ":" + (address && isIP(address) ? address : "shared");
  const now = Date.now();
  const current = counters.get(key);
  if (current && current.until > now) return ++current.count > limit;
  if (counters.size >= 1024) {
    for (const [name, bucket] of counters)
      if (bucket.until <= now) counters.delete(name);
    if (counters.size >= 1024) return true;
  }
  counters.set(key, { count: 1, until: now + 60_000 });
  return false;
}
export function failure(status: number, code: string) {
  return Response.json(
    { success: false, error: { code, message: "The request could not be completed." } },
    {
      status,
      headers: {
        "Cache-Control": "no-store",
        ...(status === 429 ? { "Retry-After": "60" } : {}),
      },
    },
  );
}
export function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin || !URL.canParse(origin)) return false;
  const parsed = new URL(origin);
  const source = request.headers.get("sec-fetch-site");
  if (
    parsed.origin !== origin ||
    parsed.host !== request.headers.get("host") ||
    (source && source !== "same-origin")
  )
    return false;
  if (
    !process.env.VERCEL &&
    ["localhost", "127.0.0.1", "[::1]"].includes(parsed.hostname)
  )
    return parsed.protocol === new URL(request.url).protocol;
  return (
    parsed.protocol === "https:" &&
    (origin === siteConfig.configuredUrl ||
      parsed.host === process.env.VERCEL_URL ||
      parsed.host === process.env.VERCEL_BRANCH_URL)
  );
}
export async function readBody(request: Request, maxBytes: number) {
  if (!request.body) return failure(400, "INVALID_REQUEST");
  const length = request.headers.get("content-length");
  if (length !== null && (!/^\d+$/.test(length) || Number(length) > maxBytes))
    return failure(413, "PAYLOAD_TOO_LARGE");
  const reader = request.body.getReader();
  const buffer = new Uint8Array(maxBytes);
  let count = 0,
    expired = false;
  const timeout = setTimeout(() => {
    expired = true;
    void reader.cancel().catch(() => undefined);
  }, 5000);
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (expired) return failure(408, "REQUEST_TIMEOUT");
      if (done) break;
      if (value.byteLength + count > maxBytes) {
        void reader.cancel().catch(() => undefined);
        return failure(413, "PAYLOAD_TOO_LARGE");
      }
      buffer.set(value, count);
      count += value.byteLength;
    }
    if (!count || (length !== null && Number(length) !== count))
      return failure(400, "INVALID_BODY");
    return buffer.subarray(0, count);
  } catch {
    return failure(400, "INVALID_BODY");
  } finally {
    clearTimeout(timeout);
    reader.releaseLock();
  }
}
export async function jsonRequest(
  request: Request,
  scope: string,
  limit: number,
  maxBytes = 8192,
): Promise<unknown> {
  if (!sameOrigin(request)) return failure(403, "ORIGIN_REJECTED");
  if (new URL(request.url).search) return failure(400, "INVALID_REQUEST");
  if (
    !/^application\/json(?:;\s*charset=utf-8)?$/i.test(
      request.headers.get("content-type") ?? "",
    ) ||
    request.headers.has("content-encoding")
  )
    return failure(415, "UNSUPPORTED_TYPE");
  if (limited(request, scope, limit)) return failure(429, "RATE_LIMITED");
  const bytes = await readBody(request, maxBytes);
  if (bytes instanceof Response) return bytes;
  try {
    return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
  } catch {
    return failure(400, "INVALID_BODY");
  }
}
