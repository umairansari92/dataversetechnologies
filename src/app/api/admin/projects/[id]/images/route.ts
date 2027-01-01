import type { NextRequest } from "next/server";
import {
  clientAddress,
  operationFailure,
  success,
  throttle,
} from "@/server/bff/operations";
import { failure, sameOrigin, readBody, limited } from "@/server/bff/request";
import { owner } from "@/server/security/owner";
import { sessionCookie } from "@/server/security/access";
import { stage } from "@/server/services/assets";
import { acceptsImageType } from "@/lib/cms";
import { uploadLimit } from "@/server/config";
export async function POST(
  request: NextRequest,
  context: RouteContext<"/api/admin/projects/[id]/images">,
) {
  try {
    if (!sameOrigin(request)) return failure(403, "ORIGIN_REJECTED");
    if (limited(request, "upload", 12)) return failure(429, "RATE_LIMITED");
    const token = request.cookies.get(sessionCookie)?.value;
    await owner(token, "images");
    await throttle("upload", clientAddress(request), 12);
    if (request.nextUrl.search || request.headers.has("content-encoding"))
      return failure(400, "INVALID_REQUEST");
    const extension = request.headers.get("x-file-extension") ?? "";
    const mime = request.headers.get("content-type") ?? "";
    if (!acceptsImageType(mime, extension)) return failure(415, "UNSUPPORTED_TYPE");
    const limit = uploadLimit();
    if (!limit) return failure(503, "UNAVAILABLE");
    const bytes = await readBody(request, limit);
    if (bytes instanceof Response) return bytes;
    return success(
      await stage(
        token,
        (await context.params).id,
        Buffer.from(bytes),
        mime,
        extension,
      ),
      201,
    );
  } catch (error) {
    return operationFailure(error);
  }
}
