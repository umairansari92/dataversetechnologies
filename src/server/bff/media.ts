import "server-only";
import { z } from "zod";
import type { NextRequest } from "next/server";
import { sessionCookie, type AccessControl } from "../security/access";
import { draftMedia, mediaLimit, type MediaGateway } from "../services/media";
import { sameOrigin, limited, readBody, failure } from "./request";

const metadata = z.strictObject({
  projectId: z.uuid(),
  contentType: z.literal("image/webp"),
  fileName: z.string().regex(/^[a-zA-Z0-9_-]{1,80}\.webp$/),
});

// Not mounted until durable sessions, restricted storage and scanning are configured.
export function mediaHandler(access: AccessControl, gateway: MediaGateway) {
  const submit = draftMedia(access, gateway);
  return async function handle(request: NextRequest) {
    try {
      if (request.method !== "POST") return failure(405, "METHOD_NOT_ALLOWED");
      if (!sameOrigin(request)) return failure(403, "ORIGIN_REJECTED");
      if (limited(request, "media", 5)) return failure(429, "RATE_LIMITED");
      const token = request.cookies.get(sessionCookie)?.value;
      const projectId = request.headers.get("x-project-id");
      const permission = await access.mediaScope(token, projectId);
      if (permission.status !== 200) return failure(permission.status, "ACCESS_DENIED");
      if (request.nextUrl.search || request.headers.has("content-encoding"))
        return failure(400, "INVALID_REQUEST");
      const fields = metadata.safeParse({
        projectId,
        fileName: request.headers.get("x-file-name"),
        contentType: request.headers.get("content-type"),
      });
      if (!fields.success) return failure(415, "UNSUPPORTED_MEDIA");
      const bytes = await readBody(request, mediaLimit);
      if (bytes instanceof Response) return bytes;
      const status = await submit(token, { ...fields.data, bytes });
      if (status !== 201) return failure(status, "MEDIA_REJECTED");
      return Response.json(
        { success: true, data: { saved: true } },
        { status, headers: { "Cache-Control": "no-store" } },
      );
    } catch {
      console.error(JSON.stringify({ event: "media.request_failed" }));
      return failure(503, "UNAVAILABLE");
    }
  };
}
