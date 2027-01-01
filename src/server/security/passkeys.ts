import "server-only";
import { randomUUID } from "node:crypto";
import {
  generateRegistrationOptions,
  generateAuthenticationOptions,
  verifyRegistrationResponse,
  verifyAuthenticationResponse,
} from "@simplewebauthn/server";
import { z } from "zod";
import { logEvent, tables, reject } from "../db";
import { authorizedWrite, invalidLogin, owner, startSession } from "./owner";
const binary = z
  .string()
  .regex(/^[a-zA-Z0-9_-]+$/)
  .max(20000);
const common = {
  id: binary,
  rawId: binary,
  type: z.literal("public-key"),
  authenticatorAttachment: z.enum(["platform", "cross-platform"]).optional(),
  clientExtensionResults: z.object({}),
};
const enrollment = z.strictObject({
  id: z.uuid(),
  credential: z.strictObject({
    ...common,
    response: z.object({ clientDataJSON: binary, attestationObject: binary }),
  }),
});
const assertion = z.strictObject({
  id: z.uuid(),
  credential: z.strictObject({
    ...common,
    response: z.object({
      clientDataJSON: binary,
      authenticatorData: binary,
      signature: binary,
      userHandle: binary.optional(),
    }),
  }),
});
export async function challenge(origin: string, register: boolean, token?: string) {
  const records = await tables();
  const actorId = register ? await owner(token, "security", true) : null;
  const account = actorId
    ? await records.users.findOne({ _id: actorId, active: true, role: "owner" })
    : null;
  if (register && !account) reject(403, "ACCESS_DENIED");
  const rpID = new URL(origin).hostname;
  const options = account
    ? await generateRegistrationOptions({
        rpName: "DataVerse Technologies",
        rpID,
        userName: account.email,
        userID: new TextEncoder().encode(account._id),
        authenticatorSelection: {
          residentKey: "required",
          userVerification: "required",
        },
      })
    : await generateAuthenticationOptions({ rpID, userVerification: "required" });
  const id = randomUUID();
  await records.challenges.insertOne({
    _id: id,
    value: options.challenge,
    actorId,
    expiresAt: new Date(Date.now() + 120000),
  });
  return { id, options };
}
async function consume(id: string, actorId: string | null, origin: string) {
  const challenge = await (
    await tables()
  ).challenges.findOneAndDelete({ _id: id, actorId, expiresAt: { $gt: new Date() } });
  if (!challenge) return invalidLogin();
  return {
    expectedChallenge: challenge.value,
    expectedOrigin: origin,
    expectedRPID: new URL(origin).hostname,
    requireUserVerification: true,
  };
}
export async function registerKey(input: unknown, origin: string, token?: string) {
  const actorId = await owner(token, "security", true);
  const parsed = enrollment.safeParse(input);
  if (!parsed.success) reject(422, "INVALID_KEY");
  const result = await verifyRegistrationResponse({
    ...(await consume(parsed.data.id, actorId, origin)),
    response: parsed.data.credential,
  }).catch(() => null);
  if (!result?.verified) reject(422, "INVALID_KEY");
  const { id, publicKey, counter } = result.registrationInfo.credential;
  await authorizedWrite(token, "security", async (records, session, idOwner) => {
    await records.users.updateOne(
      { _id: idOwner },
      {
        $set: {
          passkey: { id, key: Buffer.from(publicKey).toString("base64url"), counter },
        },
      },
      { session },
    );
    await logEvent(idOwner, "passkey.registered", idOwner, session);
  });
}
export async function authenticateKey(input: unknown, origin: string, token?: string) {
  const parsed = assertion.safeParse(input);
  if (!parsed.success) return invalidLogin();
  const options = await consume(parsed.data.id, null, origin);
  const account = await (
    await tables()
  ).users.findOne({
    "passkey.id": parsed.data.credential.id,
    active: true,
    role: "owner",
  });
  if (!account?.passkey) return invalidLogin();
  const { id, key, counter } = account.passkey;
  const result = await verifyAuthenticationResponse({
    ...options,
    response: parsed.data.credential,
    credential: {
      id,
      counter,
      publicKey: new Uint8Array(Buffer.from(key, "base64url")),
    },
  }).catch(() => null);
  if (!result?.verified) return invalidLogin();
  return startSession(
    account._id,
    account.revision,
    { credential: id, before: counter, after: result.authenticationInfo.newCounter },
    token,
  );
}
