import "server-only";
import type { NextRequest } from "next/server";
import { owner, type Permission } from "../security/owner";
import { sessionCookie } from "../security/access";
import { clientAddress, throttle, operationFailure } from "./operations";
import { workspaceEnabled } from "../config";
import { failure, jsonRequest } from "./request";

export async function mutate(
  request: NextRequest,
  permission: Permission,
  write: (body: unknown, token: string | undefined) => Promise<Response>,
) {
  try {
    const body = await jsonRequest(request, "management", 60, 24576);
    if (body instanceof Response) return body;
    if (!workspaceEnabled()) return failure(503, "UNAVAILABLE");
    const token = request.cookies.get(sessionCookie)?.value;
    await throttle("management", clientAddress(request), 60);
    await owner(token, permission, true);
    return await write(body, token);
  } catch (error) {
    return operationFailure(error);
  }
}
