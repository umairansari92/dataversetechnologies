import { type NextRequest } from "next/server";
import { z } from "zod";
import { failure, jsonRequest } from "@/server/bff/request";
import {
  clientAddress,
  operationFailure,
  success,
  throttle,
} from "@/server/bff/operations";
import { workspaceEnabled } from "@/server/config";
import { sessionCookie } from "@/server/security/access";
import { signOut, login, invalidLogin, authorizedWrite } from "@/server/security/owner";
import { challenge, authenticateKey, registerKey } from "@/server/security/passkeys";
import { logEvent, reject } from "@/server/db";
const credentials = z.strictObject({
  email: z.email().max(254).toLowerCase(),
  password: z.string().min(1).max(128),
  code: z.string().regex(/^(?:\d{6}|[a-f0-9]{32})$/),
});
export async function POST(
  request: NextRequest,
  context: RouteContext<"/api/admin/session/[action]">,
) {
  try {
    const { action } = await context.params;
    const body = await jsonRequest(request, "sessions", 30, 32768);
    if (body instanceof Response) return body;
    if (!workspaceEnabled()) return failure(503, "UNAVAILABLE");
    const token = request.cookies.get(sessionCookie)?.value;
    const origin = request.headers.get("origin");
    if (!origin) return failure(403, "ORIGIN_REJECTED");
    const address = clientAddress(request);
    await throttle("auth", address, 30);
    const response = success({ ok: true });
    if (action === "login") {
      const result = credentials.safeParse(body);
      if (!result.success) return await invalidLogin();
      response.headers.set("Set-Cookie", await login(result.data, address, token));
    } else if (action === "verify-key") {
      response.headers.set("Set-Cookie", await authenticateKey(body, origin, token));
    } else if (action === "save-key") {
      await registerKey(body, origin, token);
    } else {
      if (!z.strictObject({}).safeParse(body).success) reject(422, "VALIDATION_ERROR");
      if (action === "logout") response.headers.set("Set-Cookie", await signOut(token));
      else if (action === "register" || action === "challenge")
        return success(await challenge(origin, action === "register", token));
      else if (action === "remove-key") {
        await authorizedWrite(token, "security", async (records, session, actorId) => {
          await records.users.updateOne(
            { _id: actorId },
            { $unset: { passkey: "" } },
            { session },
          );
          await records.sessions.deleteMany({ actorId }, { session });
          await logEvent(actorId, "passkey.removed", actorId, session);
        });
        response.headers.set("Set-Cookie", await signOut(token));
      } else return failure(404, "NOT_FOUND");
    }
    return response;
  } catch (error) {
    return operationFailure(error);
  }
}
