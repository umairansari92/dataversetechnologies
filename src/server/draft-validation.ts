import { checkInquiry } from "@/lib/inquiry";
import { siteConfig } from "@/lib/site-config";

const maxBytes = 8192;
const buckets = new Map<string, { count: number; until: number }>();
function limited(request: Request) {
  // Only trust a platform-overwritten address on Vercel. Local development
  // shares one bucket. Never store form input or use this for authorization.
  const key =
    process.env.VERCEL === "1"
      ? (request.headers.get("x-vercel-forwarded-for")?.slice(0, 64) ?? "shared")
      : "shared";
  const now = Date.now();
  const bucket = buckets.get(key);
  if (bucket && bucket.until > now) return ++bucket.count > 15;
  for (const [address, current] of buckets)
    if (current.until <= now) buckets.delete(address);
  if (buckets.size >= 1024) return true;
  buckets.set(key, { count: 1, until: now + 60000 });
  return false;
}

function failure(status: number, code: string, fields = {}) {
  return Response.json(
    {
      success: false,
      error: { code, message: "Unable to validate this draft.", fields },
    },
    {
      status,
      headers: {
        "Cache-Control": "no-store",
        ...(status === 429 ? { "Retry-After": "60" } : {}),
      },
    },
  );
}

async function readDraft(body: ReadableStream<Uint8Array>) {
  const reader = body.getReader();
  const buffer = new Uint8Array(maxBytes);
  let length = 0,
    timedOut = false;
  const timeout = setTimeout(() => {
    timedOut = true;
    void reader.cancel().catch(() => undefined);
  }, 5000);
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (timedOut) return failure(408, "REQUEST_TIMEOUT");
      if (done) break;
      if (length + value.length > maxBytes) {
        void reader.cancel().catch(() => undefined);
        return failure(413, "PAYLOAD_TOO_LARGE");
      }
      buffer.set(value, length);
      length += value.length;
    }
    const input: unknown = JSON.parse(
      new TextDecoder("utf-8", { fatal: true }).decode(buffer.subarray(0, length)),
    );
    const result = checkInquiry(input);
    if (!result.ok) return failure(422, "VALIDATION_ERROR", result.errors);
    return Response.json(
      { success: true, data: { valid: true } },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return failure(400, "INVALID_BODY");
  } finally {
    clearTimeout(timeout);
    reader.releaseLock();
  }
}

export async function validateDraft(request: Request) {
  const url = new URL(request.url);
  const origin = request.headers.get("origin");
  const source = request.headers.get("sec-fetch-site");
  // Next can rewrite loopback addresses to localhost. Match the browser's
  // exact origin to the HTTP authority, including scheme and port.
  const authority = request.headers.get("host");
  const expected = url.protocol + "//" + authority;
  const allowed = origin === expected || origin === siteConfig.configuredUrl;
  if (
    !authority ||
    !allowed ||
    !origin ||
    !URL.canParse(origin) ||
    new URL(origin).host !== authority ||
    (source && source !== "same-origin")
  )
    return failure(403, "ORIGIN_REJECTED");
  if (url.search || !request.body) return failure(400, "INVALID_REQUEST");
  if (
    !/^application\/json(?:;\s*charset=utf-8)?$/i.test(
      request.headers.get("content-type") ?? "",
    ) ||
    request.headers.has("content-encoding")
  )
    return failure(415, "UNSUPPORTED_TYPE");
  if (Number(request.headers.get("content-length")) > maxBytes)
    return failure(413, "PAYLOAD_TOO_LARGE");
  if (limited(request)) return failure(429, "RATE_LIMITED");
  return readDraft(request.body);
}
