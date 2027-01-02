import { test } from "node:test";
import assert from "node:assert/strict";
import { randomUUID, createHash } from "node:crypto";
import sharp from "sharp";
import { accessControl } from "../src/server/security/access.ts";
import { draftMedia, mediaLimit } from "../src/server/services/media.ts";
import { pageHtml } from "./site.mjs";

test("The homepage shows only the first four featured records and the library paginates", async () => {
  const homepage = await pageHtml("/");
  const library = await pageHtml("/portfolio");
  const links = (html) =>
    [...html.matchAll(/href="\/portfolio\/([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(links(homepage), [
    "fixture-b",
    "fixture-c",
    "fixture-d",
    "fixture-e",
  ]);
  assert.equal(links(library).length, 12);
  assert.ok(links(library).includes("fixture-a"));
  assert.ok(library.includes('href="/portfolio?page=2#work"'));
  const next = await pageHtml("/portfolio?page=2");
  assert.ok(links(next).includes("fixture-m"));
  assert.ok(next.includes('href="/portfolio?page=1#work"'));
});

function fixture() {
  const person = { id: randomUUID(), role: "editor", revision: 1, active: true };
  const records = new Map();
  const access = accessControl({
    read: async (key) => records.get(key),
    findActor: async (id) => (person.id === id ? person : null),
    replace: async (previous, key, record) => {
      records.delete(previous);
      records.set(key, record);
    },
    revoke: async (key) => {
      records.delete(key);
    },
  });
  async function login(previous) {
    const cookie = await access.signIn(async () => person.id, previous);
    assert.match(
      cookie,
      /^__Host-dv-session=[\w-]{43}; Path=\/; HttpOnly; Secure; SameSite=Strict; Max-Age=1800$/,
    );
    return cookie.slice(cookie.indexOf("=") + 1, cookie.indexOf(";"));
  }
  const projectId = randomUUID();
  const permitted = (scope) =>
    scope.projectId === projectId &&
    (scope.assignedEditor === person.id || person.role === "owner");
  const saved = [];
  const gateway = {
    writable: async (scope) => permitted(scope),
    savePrivateDraft: async (scope, key, bytes) => {
      if (!permitted(scope)) return false;
      saved.push({ key, bytes });
      return true;
    },
    // Simulated scanner response only. No real scanner or media store is configured.
    scanAll: async (bytes) => ({
      verdict: "clean",
      bytesScanned: bytes.length,
      sha256: createHash("sha256").update(bytes).digest("hex"),
    }),
  };
  return {
    access,
    login,
    person,
    records,
    projectId,
    saved,
    gateway,
    submit: draftMedia(access, gateway),
  };
}

test("Sessions are hashed, rotated and revoked and cannot outlive an account change", async () => {
  const { access, login, person, projectId, records } = fixture();
  assert.equal(await access.signIn(async () => null), null);
  const previous = await login();
  assert.equal(records.has(previous), false);
  const token = await login(previous);
  assert.notEqual(token, previous);
  const status = async (candidate) =>
    (await access.mediaScope(candidate, projectId)).status;
  assert.equal(await status(previous), 401);
  assert.equal(await status(token), 200);
  person.revision++;
  assert.equal(await status(token), 401);
  const current = await login();
  person.active = false;
  assert.equal(await status(current), 401);
  person.active = true;
  for (const record of records.values()) record.expiresAt = Date.now() - 1;
  assert.equal(await status(current), 401);
  const last = await login();
  assert.match(await access.logout(last), /Max-Age=0$/);
  assert.equal(await status(last), 401);
});

async function upload(projectId) {
  const bytes = await sharp({
    create: { width: 24, height: 15, channels: 3, background: "#060e24" },
  })
    .withMetadata()
    .webp()
    .toBuffer();
  return { bytes, projectId, fileName: "preview.webp", contentType: "image/webp" };
}
test("Only an authorized, scoped actor can save a re-encoded private draft", async () => {
  const { submit, login, person, projectId, saved } = fixture();
  const candidate = await upload(projectId);
  assert.equal(await submit(null, candidate), 401);
  const token = await login();
  assert.equal(await submit(token, { ...candidate, projectId: randomUUID() }), 403);
  person.role = "viewer";
  assert.equal(await submit(token, candidate), 403);
  person.role = "editor";
  assert.equal(await submit(token, { ...candidate, role: "owner" }), 422);
  assert.equal(await submit(token, candidate), 201);
  assert.equal(saved.length, 1);
  assert.match(saved[0].key, /^[\da-f-]{36}\.webp$/);
  assert.equal((await sharp(saved[0].bytes).metadata()).exif, undefined);
});

test("Invalid content, partial scans, scanner outages and revoked sessions fail closed", async () => {
  const { submit, login, access, projectId, saved, gateway } = fixture();
  const token = await login();
  const candidate = await upload(projectId);
  for (const changes of [
    { fileName: "../test.webp" },
    { contentType: "image/svg+xml" },
    { bytes: Buffer.alloc(mediaLimit + 1) },
    { bytes: Buffer.alloc(80) },
    { bytes: candidate.bytes.subarray(0, 26) },
    { projectId: { $ne: null } },
  ])
    assert.equal(await submit(token, { ...candidate, ...changes }), 422);
  const scan = gateway.scanAll;
  gateway.scanAll = async (bytes) => ({ ...(await scan(bytes)), bytesScanned: 1 });
  assert.equal(await submit(token, candidate), 422);
  gateway.scanAll = async (bytes) => ({ ...(await scan(bytes)), verdict: "blocked" });
  assert.equal(await submit(token, candidate), 422);
  gateway.scanAll = async () => {
    throw new Error("Offline");
  };
  assert.equal(await submit(token, candidate), 503);
  gateway.scanAll = async (bytes) => {
    await access.logout(token);
    return scan(bytes);
  };
  assert.equal(await submit(token, candidate), 401);
  assert.equal(saved.length, 0);
});
