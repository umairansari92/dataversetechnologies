import "server-only";
import { randomBytes, randomUUID, createHash } from "node:crypto";
import { hash, verify } from "@node-rs/argon2";
import { CompactEncrypt, compactDecrypt } from "jose";
import { Secret, TOTP } from "otpauth";
import { z } from "zod";
import { encryptionKey } from "../config.ts";
import type { Admin } from "../db/models.ts";
import { transaction, logEvent } from "../db/index.ts";

const secretCode = () => randomBytes(16).toString("hex");
export const recoveryDigest = (value: string) =>
  createHash("sha256").update(value).digest("hex");
const passwordHash = (password: string) =>
  hash(password, { memoryCost: 65536, timeCost: 3, parallelism: 1 });
let dummy: Promise<string> | undefined;
export async function comparePassword(owner: Admin | null, password: string) {
  const encoded = owner?.passwordHash ?? (await (dummy ??= passwordHash(secretCode())));
  return (await verify(encoded, password)) && !!owner;
}
export function enrollment(email: string) {
  return new TOTP({
    issuer: "DataVerse",
    label: email,
    secret: new Secret({ size: 20 }),
  });
}
export async function verifyFactor(owner: Admin, code: string) {
  if (/^[a-f0-9]{32}$/.test(code)) {
    const digest = recoveryDigest(code);
    return owner.recovery.includes(digest) ? { recovery: digest } : null;
  }
  const { plaintext } = await compactDecrypt(owner.totp, encryptionKey(), {
    keyManagementAlgorithms: ["dir"],
    contentEncryptionAlgorithms: ["A256GCM"],
  });
  const generator = new TOTP({ secret: new TextDecoder().decode(plaintext) });
  const timestamp = Date.now();
  const delta = generator.validate({
    token: code,
    window: 1,
    timestamp,
    afterCounter: owner.counter,
  });
  if (delta === null) return null;
  const counter = generator.counter({ timestamp }) + delta;
  return counter > owner.counter ? { counter } : null;
}
export async function provision(
  name: string,
  email: string,
  password: string,
  generator: TOTP,
  confirmation: string,
) {
  const details = z
    .strictObject({
      name: z.string().trim().min(1).max(80),
      email: z.email().max(254).toLowerCase(),
      password: z.string().min(15).max(128),
    })
    .parse({ name, email, password });
  const timestamp = Date.now();
  const delta = generator.validate({ token: confirmation, window: 1, timestamp });
  if (delta === null) throw Error("Enrollment incomplete");
  const totp = await new CompactEncrypt(
    new TextEncoder().encode(generator.secret.base32),
  )
    .setProtectedHeader({ alg: "dir", enc: "A256GCM" })
    .encrypt(encryptionKey());
  const recovery = Array.from({ length: 8 }, secretCode);
  const now = new Date(),
    id = randomUUID(),
    encoded = await passwordHash(details.password);
  await transaction(async (records, session) => {
    await records.users.insertOne(
      {
        _id: id,
        email: details.email,
        name: details.name,
        role: "owner",
        active: true,
        revision: 1,
        createdAt: now,
        updatedAt: now,
        passwordHash: encoded,
        totp,
        counter: generator.counter({ timestamp }) + delta,
        recovery: recovery.map(recoveryDigest),
      },
      { session },
    );
    await logEvent(id, "owner.provisioned", id, session);
  });
  return recovery;
}
