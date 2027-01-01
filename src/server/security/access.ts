import { createHash, randomBytes } from "node:crypto";
import { z } from "zod";

const actor = z.strictObject({
  id: z.uuid(),
  role: z.enum(["owner", "editor", "viewer"]),
  active: z.literal(true),
  revision: z.int().nonnegative(),
});
const session = z.strictObject({
  actorId: z.uuid(),
  revision: z.int().nonnegative(),
  expiresAt: z.int().positive(),
});

export type Session = z.infer<typeof session>;
export interface SessionStore {
  read(tokenHash: string): Promise<unknown>;
  // Implement as an atomic swap. Never store the plaintext cookie.
  replace(
    previousHash: string | null,
    tokenHash: string,
    record: Session,
  ): Promise<void>;
  revoke(tokenHash: string): Promise<void>;
  findActor(actorId: string): Promise<unknown>;
}
export const sessionCookie = "__Host-dv-session";
const lifetime = 30 * 60;
const flags = "; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=";

function hash(token: unknown) {
  if (typeof token !== "string" || !/^[-_A-Za-z0-9]{43}$/.test(token)) return null;
  return createHash("sha256").update(token).digest("hex");
}
export function accessControl(store: SessionStore) {
  async function current(token: unknown) {
    const tokenHash = hash(token);
    if (!tokenHash) return null;
    const record = session.safeParse(await store.read(tokenHash));
    if (!record.success || record.data.expiresAt <= Date.now()) return null;
    const person = actor.safeParse(await store.findActor(record.data.actorId));
    if (
      !person.success ||
      person.data.id !== record.data.actorId ||
      person.data.revision !== record.data.revision
    )
      return null;
    return {
      requestingActor: person.data,
      tokenHash,
      expiresAt: record.data.expiresAt,
    };
  }
  return {
    current,
    // The identity verifier must run on the server. Never pass a request body as the actor.
    async signIn(verifyIdentity: () => Promise<unknown>, previous: unknown) {
      const actorId = z.uuid().safeParse(await verifyIdentity());
      if (!actorId.success) return null;
      const candidate = actor.safeParse(await store.findActor(actorId.data));
      if (!candidate.success || candidate.data.id !== actorId.data) return null;
      const token = randomBytes(32).toString("base64url");
      const tokenHash = hash(token);
      if (!tokenHash) return null;
      await store.replace(hash(previous), tokenHash, {
        actorId: actorId.data,
        revision: candidate.data.revision,
        expiresAt: Date.now() + lifetime * 1000,
      });
      return sessionCookie + "=" + token + flags + lifetime;
    },
    async logout(token: unknown) {
      const tokenHash = hash(token);
      if (tokenHash) await store.revoke(tokenHash);
      return sessionCookie + "=" + flags + "0";
    },
    async mediaScope(token: unknown, project: unknown) {
      const identity = await current(token);
      if (!identity) return { status: 401 } as const;
      const projectId = z.uuid().safeParse(project);
      const { requestingActor, tokenHash, expiresAt } = identity;
      if (!projectId.success || requestingActor.role === "viewer")
        return { status: 403 } as const;
      const authorizedResourceScope = {
        projectId: projectId.data,
        tokenHash,
        expiresAt,
        actorId: requestingActor.id,
        revision: requestingActor.revision,
        assignedEditor: requestingActor.role === "editor" ? requestingActor.id : null,
      };
      return { status: 200, authorizedResourceScope } as const;
    },
  };
}
export type AccessControl = ReturnType<typeof accessControl>;
export type MediaScope = Extract<
  Awaited<ReturnType<AccessControl["mediaScope"]>>,
  { status: 200 }
>["authorizedResourceScope"];
