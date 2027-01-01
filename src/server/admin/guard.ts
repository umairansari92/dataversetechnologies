import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { sessionCookie } from "../security/access";
import { owner, type Permission } from "../security/owner";
import { OperationError, tables } from "../db";
export async function protectedData(permission: Permission) {
  const token = (await cookies()).get(sessionCookie)?.value;
  try {
    const actorId = await owner(token, permission);
    return { records: await tables(), actorId };
  } catch (error) {
    if (error instanceof OperationError && [401, 403].includes(error.status))
      redirect("/admin/login");
    throw error;
  }
}
