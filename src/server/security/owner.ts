import "server-only";
import type { ClientSession } from "mongodb";
import { accessControl, type SessionStore } from "./access";
import { tables, transaction, reject, logEvent } from "../db";
import type { Tables } from "../db/models";
import { workspaceEnabled } from "../config";
import { throttle } from "../bff/operations";
import { comparePassword, verifyFactor } from "./credentials";

function sessionStore(records: Tables, session?: ClientSession): SessionStore {
  return {
    async findActor(id) {
      const person = await records.users.findOne(
        { _id: id },
        { session, projection: { role: 1, revision: 1, active: 1 } },
      );
      if (person)
        return {
          id,
          role: person.role,
          revision: person.revision,
          active: person.active,
        };
    },
    async read(key) {
      const record = await records.sessions.findOne({ _id: key }, { session });
      if (record)
        return {
          actorId: record.actorId,
          revision: record.revision,
          expiresAt: record.expiresAt.getTime(),
        };
    },
    async replace(previous, key, record) {
      if (previous) await records.sessions.deleteOne({ _id: previous }, { session });
      const now = new Date();
      await records.sessions.insertOne(
        {
          _id: key,
          ...record,
          expiresAt: new Date(record.expiresAt),
          createdAt: now,
          updatedAt: now,
        },
        { session },
      );
    },
    async revoke(key) {
      await records.sessions.deleteOne({ _id: key }, { session });
    },
  };
}
export type Permission =
  | "overview"
  | "projects"
  | "images"
  | "inquiries"
  | "settings"
  | "security"
  | "activity"
  | "publish"
  | "delete";
const grants: Record<Permission, boolean> = {
  overview: false,
  projects: false,
  images: false,
  inquiries: false,
  settings: true,
  security: true,
  activity: false,
  publish: true,
  delete: true,
};
export async function owner(
  token: string | undefined,
  permission: Permission,
  fresh = false,
  session?: ClientSession,
) {
  if (!token || !workspaceEnabled()) reject(401, "LOGIN_REQUIRED");
  const records = await tables();
  const identity = await accessControl(sessionStore(records, session)).current(token);
  if (
    !identity ||
    identity.requestingActor.role !== "owner" ||
    !Object.hasOwn(grants, permission)
  ) {
    await logEvent(identity?.requestingActor.id ?? null, "access.denied", permission);
    reject(identity ? 403 : 401, "ACCESS_DENIED");
  }
  const { requestingActor, tokenHash, expiresAt } = identity;
  if (fresh && grants[permission] && expiresAt - Date.now() < 20 * 60000)
    reject(403, "REAUTHENTICATE");
  if (session) {
    // Concurrent revocation or account changes must invalidate a pending write.
    const now = new Date();
    const activeSession = await records.sessions.updateOne(
      { _id: tokenHash, expiresAt: { $gt: now }, revision: requestingActor.revision },
      { $set: { updatedAt: now } },
      { session },
    );
    const activeOwner = await records.users.updateOne(
      {
        _id: requestingActor.id,
        active: true,
        revision: requestingActor.revision,
        role: "owner",
      },
      { $set: { updatedAt: now } },
      { session },
    );
    if (!activeOwner.matchedCount || !activeSession.matchedCount)
      reject(403, "ACCESS_DENIED");
  }
  return requestingActor.id;
}
export function authorizedWrite<Result>(
  token: string | undefined,
  permission: Permission,
  write: (records: Tables, session: ClientSession, actorId: string) => Promise<Result>,
) {
  return transaction(async (records, session) =>
    write(records, session, await owner(token, permission, true, session)),
  );
}
export async function signOut(token: string | undefined) {
  return transaction(async (records, session) => {
    const access = accessControl(sessionStore(records, session));
    const identity = await access.current(token);
    const cookie = await access.logout(token);
    if (identity)
      await logEvent(identity.requestingActor.id, "session.logout", "account", session);
    return cookie;
  });
}
export async function invalidLogin(): Promise<never> {
  await logEvent(null, "login.failed", "account");
  reject(401, "INVALID_LOGIN");
}
export async function login(
  identity: { email: string; password: string; code: string },
  address: string,
  previous?: string,
) {
  await throttle("login", address, 12, 10);
  await throttle("login-account", identity.email, 8, 10);
  const user = await (await tables()).users.findOne({ email: identity.email });
  if (
    !(await comparePassword(user, identity.password)) ||
    !user?.active ||
    user.role !== "owner"
  )
    return invalidLogin();
  const factor = await verifyFactor(user, identity.code);
  if (!factor) return invalidLogin();
  return startSession(user._id, user.revision, factor, previous);
}
type Factor =
  | { counter: number }
  | { recovery: string }
  | { credential: string; before: number; after: number };
export async function startSession(
  id: string,
  revision: number,
  factor: Factor,
  previous?: string,
) {
  const cookie = await transaction(async (records, session) => {
    const now = new Date();
    const filter = { _id: id, revision, role: "owner", active: true };
    const timestamps = { updatedAt: now, lastLoginAt: now };
    const updated =
      "recovery" in factor
        ? await records.users.updateOne(
            { ...filter, recovery: factor.recovery },
            { $pull: { recovery: factor.recovery }, $set: timestamps },
            { session },
          )
        : "counter" in factor
          ? await records.users.updateOne(
              { ...filter, counter: { $lt: factor.counter } },
              { $set: { ...timestamps, counter: factor.counter } },
              { session },
            )
          : await records.users.updateOne(
              {
                ...filter,
                "passkey.id": factor.credential,
                "passkey.counter": factor.before,
              },
              { $set: { ...timestamps, "passkey.counter": factor.after } },
              { session },
            );
    if (!updated.matchedCount) return null;
    const cookie = await accessControl(sessionStore(records, session)).signIn(
      async () => id,
      previous,
    );
    if (!cookie) reject(401, "INVALID_LOGIN");
    await logEvent(
      id,
      "recovery" in factor ? "login.recovery" : "login.success",
      "account",
      session,
    );
    return cookie;
  });
  return cookie ?? invalidLogin();
}
