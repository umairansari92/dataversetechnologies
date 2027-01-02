import assert from "node:assert/strict";
import { test, after } from "node:test";
import { MongoClient } from "mongodb";
import { TOTP, Secret } from "otpauth";
import { origin } from "./site.mjs";
const client = new MongoClient(process.env.MONGODB_URI);
after(() => client.close());
const database = client.db(process.env.MONGODB_DATABASE);
const users = database.collection("admin_users"),
  sessions = database.collection("sessions");
const credentials = {
  email: "owner@example.test",
  password: process.env.TEST_OWNER_PASSWORD,
  code: process.env.TEST_RECOVERY,
};
let cookie = "";
function post(path, body, auth = cookie) {
  return fetch(origin + "/api/admin/" + path, {
    method: "POST",
    headers: { origin, "Content-Type": "application/json", cookie: auth },
    body: JSON.stringify(body),
  });
}
async function signIn(code) {
  const response = await post("session/login", { ...credentials, code });
  assert.equal(response.status, 200);
  const header = response.headers.get("set-cookie");
  assert.match(
    header,
    /^__Host-dv-session=.+; Path=\/; HttpOnly; Secure; SameSite=Strict;/,
  );
  cookie = header.split(";")[0];
}
test("Owner authentication, role, revision, recovery, expiry and logout are enforced on the server", async () => {
  const visitor = await fetch(origin + "/admin", { redirect: "manual" });
  assert.ok([303, 307].includes(visitor.status));
  assert.equal((await post("settings", {})).status, 401);
  assert.equal(
    (await post("session/login", { ...credentials, password: "invalid" })).status,
    401,
  );
  await users.updateOne({ role: "owner" }, { $set: { active: false } });
  assert.equal((await post("session/login", credentials)).status, 401);
  await users.updateOne({ role: "owner" }, { $set: { active: true } });
  await signIn(credentials.code);
  assert.equal((await post("session/login", credentials)).status, 401);
  assert.equal(await sessions.countDocuments(), 1);
  assert.ok(!JSON.stringify(await sessions.findOne()).includes(cookie.split("=")[1]));
  const preferences = { notifications: true, featuredLimit: 4 };
  assert.equal((await post("settings", preferences)).status, 200);
  await users.updateOne({ role: "owner" }, { $set: { role: "editor" } });
  assert.equal((await post("settings", preferences)).status, 403);
  await users.updateOne({ role: "editor" }, { $set: { role: "owner", active: false } });
  assert.equal((await post("settings", preferences)).status, 401);
  await users.updateOne(
    { role: "owner" },
    { $set: { active: true }, $inc: { revision: 1 } },
  );
  assert.equal((await post("settings", preferences)).status, 401);
  const generator = new TOTP({ secret: Secret.fromHex(process.env.TEST_OTP) });
  const code = generator.generate();
  await signIn(code);
  assert.equal((await post("session/login", { ...credentials, code })).status, 401);
  await sessions.updateMany({}, { $set: { expiresAt: new Date(0) } });
  assert.equal((await post("settings", preferences)).status, 401);
  await signIn(generator.generate({ timestamp: Date.now() + 30000 }));
  assert.equal((await post("session/logout", {})).status, 200);
  assert.equal((await post("settings", preferences)).status, 401);
  const audit = JSON.stringify(
    await database.collection("activity_logs").find().toArray(),
  );
  for (const secret of [
    credentials.password,
    credentials.code,
    cookie,
    credentials.email,
  ])
    assert.ok(!audit.includes(secret));
});

test("Owner CMS enforces publication boundaries, URL validation, image ownership, ordering and safe deletion", async () => {
  // Isolate the CMS assertions from the preceding lifecycle test's rate counters.
  const account = await users.findOne({ role: "owner" });
  const { createHash, randomUUID, randomBytes } = await import("node:crypto");
  const sessionToken = randomBytes(32).toString("base64url");
  cookie = "__Host-dv-session=" + sessionToken;
  const stamp = { createdAt: new Date(), updatedAt: new Date() };
  await sessions.insertOne({
    _id: createHash("sha256").update(sessionToken).digest("hex"),
    actorId: account._id,
    revision: account.revision,
    expiresAt: new Date(Date.now() + 1800000),
    ...stamp,
  });
  const draft = {
    id: randomUUID(),
    title: "CMS QA sample",
    tagline: "A private project for testing",
    category: "Software",
    kind: "Test",
    features: ["UI"],
    technologies: [],
    liveUrl: "https://example.test/project",
    linkedinUrl: "",
    githubUrl: "",
    seoTitle: "",
    seoDescription: "",
    status: "draft",
    images: [],
    revision: 0,
    displayOrder: 20,
    isFeatured: false,
  };
  const path = "/portfolio/cms-qa-sample";
  const sampleImage = () => ({ id: randomUUID(), alt: "Example image" });
  assert.equal((await post("projects", draft, "")).status, 401);
  for (const value of [
    { title: "" },
    { tagline: "" },
    { liveUrl: "" },
    { liveUrl: "javascript:alert(1)" },
    { githubUrl: "https://github.com.other.example/test" },
    { linkedinUrl: "https://example.test/posts/123" },
    { images: Array.from({ length: 6 }, sampleImage) },
    { extra: true },
  ]) {
    assert.equal((await post("projects", { ...draft, ...value })).status, 422);
  }
  assert.equal((await post("projects", draft)).status, 200);
  assert.equal((await post("projects", { ...draft, id: randomUUID() })).status, 409);
  const projects = database.collection("projects");
  const assets = database.collection("media_assets");
  const publicMarkup = async (url) => (await fetch(origin + url)).text();
  assert.ok(!(await publicMarkup("/portfolio")).includes(draft.tagline));
  assert.ok(!(await publicMarkup("/sitemap.xml")).includes(path));
  assert.equal((await fetch(origin + path)).status, 404);
  const url = "projects/" + draft.id + "/images";
  assert.equal((await post(url, {}, "")).status, 401);
  assert.equal((await post(url, {})).status, 415);
  const images = Array.from({ length: 5 }, sampleImage);
  const update = { ...draft, revision: 1, images };
  assert.equal((await post("projects", update)).status, 422);
  await assets.insertMany(
    images.map(({ id }) => ({
      _id: id,
      projectId: draft.id,
      publicId: "dataverse/projects/" + draft.id + "/" + id,
      version: 1,
      ownerId: account._id,
      state: "staged",
      attempts: 0,
      nextAttempt: new Date(Date.now() + 1800000),
      ...stamp,
    })),
  );
  assert.equal((await post("projects", update)).status, 200);
  assert.equal((await post("projects", update)).status, 409);
  assert.equal(
    (
      await post("projects", {
        ...update,
        revision: 2,
        images: [...images, sampleImage()],
      })
    ).status,
    422,
  );
  images.reverse();
  const dropped = images.pop();
  assert.equal(
    (await post("projects", { ...update, revision: 2, images })).status,
    200,
  );
  const changed = await projects.findOne({ _id: draft.id });
  assert.deepEqual(changed.images, images);
  assert.ok(
    ["remove", "deleting"].includes((await assets.findOne({ _id: dropped.id })).state),
  );
  const published = {
    ...draft,
    revision: 3,
    status: "published",
    title: "Updated sample",
    seoTitle: "Updated public page",
  };
  assert.equal((await post("projects", published)).status, 200);
  assert.ok((await publicMarkup(path)).includes(published.seoTitle));
  assert.ok((await publicMarkup("/portfolio")).includes(published.title));
  if (
    process.env.VERCEL_ENV === "production" &&
    process.env.VERCEL_PROJECT_PRODUCTION_URL
  )
    assert.ok((await publicMarkup("/sitemap.xml")).includes(path));
  assert.equal((await post("projects", { ...draft, revision: 4 })).status, 200);
  assert.ok(!(await publicMarkup("/portfolio")).includes(published.title));
  assert.ok(!(await publicMarkup("/sitemap.xml")).includes(path));
  assert.equal((await fetch(origin + path)).status, 404);
  const remove = (confirm) =>
    fetch(origin + "/api/admin/projects", {
      method: "DELETE",
      headers: { cookie, origin, "content-type": "application/json" },
      body: JSON.stringify({ id: draft.id, revision: 5, confirm }),
    });
  assert.equal((await remove(false)).status, 422);
  assert.equal((await remove(true)).status, 200);
  assert.equal((await projects.findOne({ _id: draft.id })).status, "archived");
  assert.equal((await post("projects", { ...published, revision: 6 })).status, 409);
  const admin = await fetch(origin + "/admin/projects", { headers: { cookie } });
  assert.ok(admin.headers.get("cache-control").includes("no-store"));
  assert.ok(admin.headers.get("x-robots-tag").includes("noindex"));
  assert.equal((await fetch(origin + "/api/maintenance")).status, 401);
});
test("Private notes, filtered search, retries, origin checks and fresh login rules", async () => {
  const lead = {
    fullName: "Search Example",
    email: "inbox-only@example.test",
    company: "",
    interest: "AI Solutions",
    budget: "",
    description: "This private message is for the owner.",
    website: "",
  };
  const sent = await fetch(origin + "/api/inquiries", {
    method: "POST",
    headers: { origin, "content-type": "application/json" },
    body: JSON.stringify(lead),
  });
  assert.equal(sent.status, 201);
  const saved = await database.collection("inquiries").findOne({ email: lead.email });
  const path = "inquiries/" + saved._id;
  const update = {
    action: "update",
    status: "IN_PROGRESS",
    note: "Owner-only note",
    revision: 1,
  };
  assert.equal((await post(path, update, "")).status, 401);
  const rejected = await fetch(origin + "/api/admin/" + path, {
    method: "POST",
    headers: {
      cookie,
      origin: "https://other.example",
      "content-type": "application/json",
    },
    body: JSON.stringify(update),
  });
  assert.equal(rejected.status, 403);
  assert.equal((await post(path, update)).status, 200);
  assert.equal((await post(path, update)).status, 409);
  const reply = await post("search", { q: lead.email });
  const { data } = await reply.json();
  const filtered = await fetch(origin + "/admin/inquiries?search=" + data.id, {
    headers: { cookie },
  });
  assert.ok((await filtered.text()).includes(lead.email));
  const privatePage = await fetch(origin + "/admin/" + path, { headers: { cookie } });
  assert.ok((await privatePage.text()).includes(update.note));
  for (const url of ["/", "/contact", "/portfolio", "/admin/" + path]) {
    const markup = await (await fetch(origin + url)).text();
    for (const value of [update.note, lead.description, lead.email])
      assert.ok(!markup.includes(value));
  }
  assert.equal((await post(path, { action: "retry" })).status, 503);
  assert.equal(
    await database.collection("inquiries").countDocuments({ _id: saved._id }),
    1,
  );
  await sessions.updateMany({}, { $set: { expiresAt: new Date(Date.now() + 60000) } });
  assert.equal(
    (await post("settings", { notifications: true, featuredLimit: 3 })).status,
    403,
  );
  assert.equal((await post("session/register", {})).status, 403);
});

test("Only an authorized owner can stage a new WebP through the real project image route", async (context) => {
  const { createHash, randomUUID, randomBytes } = await import("node:crypto");
  const { default: sharp } = await import("sharp");
  const { v2: cloudinary } = await import("cloudinary");
  const { Writable } = await import("node:stream");
  const { default: https } = await import("node:https");
  const account = await users.findOne({ role: "owner" });
  const project = await database.collection("projects").findOne({ slug: "fixture-a" });
  const assets = database.collection("media_assets");
  const token = randomBytes(32).toString("base64url");
  const sessionId = createHash("sha256").update(token).digest("hex");
  await sessions.insertOne({
    _id: sessionId,
    actorId: account._id,
    revision: account.revision,
    expiresAt: new Date(Date.now() + 1800000),
    createdAt: new Date(),
    updatedAt: new Date(),
  });
  context.after(async () => {
    for (const key of [
      "NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME",
      "CLOUDINARY_API_SECRET",
      "CLOUDINARY_API_KEY",
    ])
      process.env[key] = "";
    await sessions.deleteOne({ _id: sessionId });
  });
  const source = await sharp({
    create: { width: 56, height: 27, channels: 3, background: "teal" },
  })
    .withMetadata()
    .png()
    .toBuffer();
  const send = (body, headers = {}, id = project._id) =>
    fetch(origin + "/api/admin/projects/" + id + "/images", {
      method: "POST",
      headers: {
        origin,
        cookie: "__Host-dv-session=" + token,
        "content-type": "image/png",
        "x-file-extension": "png",
        ...headers,
      },
      body,
    });
  const uploads = [];
  // Even an accidentally unmocked provider must not leave the test process.
  context.mock.method(https, "request", () => {
    throw Error("Unexpected external request");
  });
  context.mock.method(
    cloudinary.uploader,
    "upload_stream",
    (options, done) =>
      new Writable({
        write(chunk, encoding, callback) {
          uploads.push({ chunk, options });
          done(null, {
            public_id: options.public_id,
            resource_type: "image",
            type: "authenticated",
            version: 1,
            format: "webp",
            bytes: chunk.length,
            width: 56,
            height: 27,
            secure_url:
              "https://res.cloudinary.com/" +
              options.cloud_name +
              "/image/authenticated/v1/" +
              options.public_id +
              ".webp",
          });
          callback();
        },
      }),
  );
  assert.equal(
    (await send(source, { origin: "https://unrelated.example" })).status,
    403,
  );
  assert.equal((await send(source, { cookie: "" })).status, 401);
  assert.equal((await send(source)).status, 503);
  process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME = "unit-test";
  process.env.CLOUDINARY_API_SECRET = randomBytes(20).toString("hex");
  process.env.CLOUDINARY_API_KEY = randomBytes(10).toString("hex");
  assert.equal((await send(source, {}, randomUUID())).status, 404);
  assert.equal((await send(source, { "x-file-extension": "jpg" })).status, 415);
  assert.equal((await send(source, { "content-encoding": "gzip" })).status, 400);
  assert.equal((await send(Buffer.from("no pixels"))).status, 415);
  assert.equal((await send(Buffer.alloc(2097153))).status, 413);
  assert.equal(uploads.length, 0);
  assert.equal(await assets.countDocuments({ projectId: project._id }), 0);
  const response = await send(source);
  assert.equal(response.status, 201);
  const payload = await response.json();
  assert.equal(uploads.length, 1);
  const [{ chunk, options }] = uploads;
  assert.deepEqual(options.allowed_formats, ["webp"]);
  assert.equal(options.type, "authenticated");
  assert.equal(options.overwrite, false);
  const header = await sharp(chunk).metadata();
  assert.equal(header.format, "webp");
  assert.equal(header.exif, undefined);
  const saved = await assets.findOne({ _id: payload.data.id });
  assert.equal(saved.state, "staged");
  assert.equal(saved.projectId, project._id);
  assert.equal(saved.ownerId, account._id);
  assert.equal(saved.bytes, chunk.length);
  assert.equal(saved.publicId, options.public_id);
  await sessions.deleteOne({ _id: sessionId });
  assert.equal((await send(source)).status, 401);
  assert.equal(uploads.length, 1);
});
