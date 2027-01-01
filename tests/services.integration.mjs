import { test, after } from "node:test";
import assert from "node:assert/strict";
import { randomUUID, randomBytes } from "node:crypto";
import sharp from "sharp";
import { tables } from "../src/server/db/index.ts";
import { inspectImage } from "../src/server/services/images.ts";
import { deliver, sendNotification } from "../src/server/integrations/notifications.ts";
import {
  assetPath,
  signedImage,
  destroyImage,
} from "../src/server/integrations/cloud.ts";
after(async () => {
  if (globalThis.dvMongo) await (await globalThis.dvMongo).client.close();
});
function sample(width = 200, height = 125) {
  return sharp({
    create: { width, height, channels: 4, background: "rgba(0,30,120,0.6)" },
  });
}

test("Four raster formats are fully decoded and rewritten without original metadata", async () => {
  for (const format of ["png", "jpeg", "webp", "avif"]) {
    const bytes = await sample().withMetadata().toFormat(format).toBuffer();
    const output = await inspectImage(bytes, "image/" + format, format);
    assert.equal(output.info.format, "webp");
    const header = await sharp(output.data).metadata();
    assert.equal(header.width, 200);
    assert.equal(header.height, 125);
    for (const key of ["exif", "icc", "iptc", "xmp"])
      assert.equal(header[key], undefined);
    assert.equal(
      (await sharp(output.data).raw().toBuffer()).length,
      200 * 125 * header.channels,
    );
    if (format !== "jpeg") assert.equal(header.hasAlpha, true);
    for (const broken of [
      bytes.subarray(0, 12),
      bytes.subarray(0, bytes.length - 1),
      Buffer.concat([bytes, Buffer.from("trailing bytes")]),
    ])
      await assert.rejects(inspectImage(broken, "image/" + format, format), {
        status: 415,
      });
  }
  const portrait = await sample(3000, 1200)
    .withMetadata({ orientation: 6 })
    .jpeg({ progressive: true })
    .toBuffer();
  const rotated = await inspectImage(portrait, "image/jpeg", "jpg");
  assert.deepEqual([rotated.info.width, rotated.info.height], [819, 2048]);
});

test("Size, signature, MIME, extension, dimensions and single-frame rules reject invalid input", async () => {
  const bytes = await sample().png().toBuffer();
  for (const [candidate, mime, extension] of [
    [Buffer.from("<svg/>"), "image/png", "png"],
    [Buffer.from("not an image"), "image/webp", "webp"],
    [bytes, "image/webp", "webp"],
    [bytes, "image/png", "jpeg"],
    [bytes, "image/png", "../png"],
    [bytes, "image/png", "png.txt"],
    [bytes, "image/svg+xml", "svg"],
    [Buffer.concat([bytes, bytes]), "image/png", "png"],
    [
      Buffer.concat([Buffer.from("89504e470d0a1a0a", "hex"), Buffer.alloc(100)]),
      "image/png",
      "png",
    ],
  ])
    await assert.rejects(inspectImage(candidate, mime, extension), { status: 415 });
  await assert.rejects(inspectImage(Buffer.alloc(2097153), "image/png", "png"), {
    status: 413,
  });
  const damaged = Buffer.from(bytes);
  damaged[damaged.length - 1] ^= 1;
  await assert.rejects(inspectImage(damaged, "image/png", "png"), { status: 415 });
  const oversized = await sample(4097, 2).png().toBuffer();
  await assert.rejects(inspectImage(oversized, "image/png", "png"), { status: 422 });
  const tooManyPixels = await sample(3000, 2700).png().toBuffer();
  await assert.rejects(inspectImage(tooManyPixels, "image/png", "png"), {
    status: 422,
  });
  const animation = await sharp(randomBytes(12 * 12 * 3 * 2), {
    raw: { width: 12, height: 24, channels: 3, pageHeight: 12 },
  })
    .webp({ delay: [100, 100] })
    .toBuffer();
  assert.equal((await sharp(animation).metadata()).pages, 2);
  await assert.rejects(inspectImage(animation, "image/webp", "webp"), { status: 415 });
});

test("A damaged image with matching container boundaries cannot pass decoding", async () => {
  const original = await sample().jpeg().toBuffer();
  const truncated = Buffer.concat([
    original.subarray(0, original.length - 40),
    original.subarray(-2),
  ]);
  await assert.rejects(inspectImage(truncated, "image/jpeg", "jpg"), { status: 422 });
});

test("Cloudinary configuration enables uploads without a scanner and enforces the 2 MiB ceiling", async () => {
  const { uploadLimit } = await import("../src/server/config.ts");
  assert.equal(uploadLimit(), 0);
  const previous = process.env.PROJECT_IMAGE_MAX_BYTES;
  try {
    process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME = "unit-test";
    process.env.CLOUDINARY_API_SECRET = randomBytes(16).toString("hex");
    process.env.CLOUDINARY_API_KEY = randomBytes(10).toString("hex");
    assert.equal(uploadLimit(), 2097152);
    process.env.PROJECT_IMAGE_MAX_BYTES = "2097153";
    assert.equal(uploadLimit(), 0);
    process.env.PROJECT_IMAGE_MAX_BYTES = "65536";
    assert.equal(uploadLimit(), 65536);
  } finally {
    process.env.PROJECT_IMAGE_MAX_BYTES = previous;
    for (const key of [
      "NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME",
      "CLOUDINARY_API_SECRET",
      "CLOUDINARY_API_KEY",
    ])
      process.env[key] = "";
  }
});
test("Cloudinary URL signatures use only managed paths and keep private configuration off the client", async () => {
  process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME = "unit-test";
  process.env.CLOUDINARY_API_SECRET = randomBytes(24).toString("hex");
  process.env.CLOUDINARY_API_KEY = randomBytes(10).toString("hex");
  const id = randomUUID(),
    projectId = randomUUID();
  const asset = {
    _id: id,
    projectId,
    publicId: assetPath(projectId, id),
    version: 100,
  };
  const url = signedImage(asset, 720);
  assert.match(
    url,
    /^https:\/\/res.cloudinary.com\/unit-test\/image\/authenticated\/s--/,
  );
  assert.ok(url.includes("w_720") && !url.includes(process.env.CLOUDINARY_API_SECRET));
  await assert.rejects(destroyImage({ ...asset, projectId: randomUUID() }));
});
test("Provider outage keeps the lead, retry shares an idempotency key, concurrent workers send once", async () => {
  const records = await tables();
  const id = randomUUID(),
    now = new Date();
  const lead = {
    _id: id,
    fullName: "Test Visitor",
    email: "visitor@example.test",
    description: "A message for the owner",
    interest: "AI Solutions",
    createdAt: now,
    mobileNumber: "03001234567",
  };
  await records.leads.insertOne(lead);
  await records.deliveries.insertOne({
    _id: id,
    status: "pending",
    nextAttempt: now,
    attempts: 0,
    createdAt: now,
    updatedAt: now,
  });
  const originalFetch = globalThis.fetch;
  const calls = [];
  const providerId = randomUUID();
  try {
    process.env.RESEND_API_KEY = randomBytes(16).toString("hex");
    process.env.RESEND_FROM_EMAIL = "sender@example.test";
    process.env.CONTACT_NOTIFICATION_EMAIL = "owner@example.test";
    globalThis.fetch = async (url, options) => {
      assert.equal(url, "https://api.resend.com/emails");
      calls.push(options);
      return calls.length === 1
        ? new Response("offline", { status: 503 })
        : Response.json({ id: providerId });
    };
    assert.equal(await deliver(id), false);
    assert.equal((await records.deliveries.findOne({ _id: id })).status, "failed");
    assert.equal((await records.leads.findOne({ _id: id })).email, lead.email);
    const retry = () => deliver(id, sendNotification, true);
    const results = await Promise.all([retry(), retry()]);
    assert.deepEqual(results.sort(), [false, true]);
    assert.equal(calls.length, 2);
    assert.equal(
      calls[0].headers["Idempotency-Key"],
      calls[1].headers["Idempotency-Key"],
    );
    assert.ok(JSON.parse(calls[0].body).text.includes(lead.mobileNumber));
    assert.equal(
      (await records.deliveries.findOne({ _id: id })).providerId,
      providerId,
    );
    assert.equal(await retry(), false);
  } finally {
    globalThis.fetch = originalFetch;
    await records.leads.deleteOne({ _id: id });
    await records.deliveries.deleteOne({ _id: id });
  }
});

test("The Cloudinary adapter verifies the authenticated upload response before association", async (context) => {
  const { v2: cloudinary } = await import("cloudinary");
  const { storeImage } = await import("../src/server/integrations/cloud.ts");
  const { Writable } = await import("node:stream");
  const file = await sharp({
    create: { width: 2, height: 5, channels: 3, background: "white" },
  })
    .webp()
    .toBuffer();
  const projectId = randomUUID(),
    id = randomUUID();
  const asset = {
    projectId,
    _id: id,
    width: 2,
    height: 5,
    publicId: assetPath(projectId, id),
  };
  const url =
    "https://res.cloudinary.com/unit-test/image/authenticated/v12/" +
    asset.publicId +
    ".webp";
  let valid = true;
  context.mock.method(cloudinary.uploader, "upload_stream", (options, done) => {
    assert.equal(options.overwrite, false);
    assert.equal(options.type, "authenticated");
    assert.equal(options.signature_algorithm, "sha256");
    assert.equal(options.public_id, asset.publicId);
    return new Writable({
      write(chunk, encoding, callback) {
        assert.deepEqual(chunk, file);
        done(null, {
          version: 12,
          format: "webp",
          type: "authenticated",
          width: 2,
          height: 5,
          public_id: valid ? asset.publicId : "unrelated",
          resource_type: "image",
          bytes: file.length,
          secure_url: url,
        });
        callback();
      },
    });
  });
  assert.deepEqual(await storeImage(asset, file), { version: 12, secureUrl: url });
  valid = false;
  await assert.rejects(storeImage(asset, file));
});
test("Abandoned media cleanup retries failures without touching attached images", async () => {
  const { cleanAssets } = await import("../src/server/services/cleanup.ts");
  const records = await tables();
  const id = randomUUID(),
    kept = randomUUID(),
    projectId = randomUUID();
  const entry = { projectId, nextAttempt: new Date(0), attempts: 0 };
  await records.assets.insertMany([
    { ...entry, _id: id, state: "staged", publicId: assetPath(projectId, id) },
    { ...entry, _id: kept, state: "attached", publicId: assetPath(projectId, kept) },
  ]);
  await cleanAssets(async () => {
    throw Error("offline");
  });
  const failed = await records.assets.findOne({ _id: id });
  assert.equal(failed.attempts, 1);
  await records.assets.updateOne({ _id: id }, { $set: { nextAttempt: new Date(0) } });
  const cleaned = [];
  await cleanAssets(async (asset) => cleaned.push(asset._id));
  assert.deepEqual(cleaned, [id]);
  assert.equal(await records.assets.findOne({ _id: id }), null);
  assert.ok(await records.assets.findOne({ _id: kept }));
  await records.assets.deleteOne({ _id: kept });
});

test("Google notifications use a fixed TLS server, reject mixed credentials and avoid uncertain resends", async (context) => {
  const { default: nodemailer } = await import("nodemailer");
  const { mailConfig } = await import("../src/server/config.ts");
  const records = await tables();
  const sender = "sender@example.test";
  const key = randomBytes(8).toString("hex");
  const fields = [
    "GMAIL_USER",
    "GMAIL_APP_PASSWORD",
    "CONTACT_NOTIFICATION_EMAIL",
    "RESEND_FROM_EMAIL",
    "RESEND_API_KEY",
  ];
  const original = fields.map((field) => process.env[field]);
  const calls = [];
  const ids = [];
  context.after(async () => {
    fields.forEach((field, index) => {
      if (original[index] === undefined) delete process.env[field];
      else process.env[field] = original[index];
    });
    await records.leads.deleteMany({ _id: { $in: ids } });
    await records.deliveries.deleteMany({ _id: { $in: ids } });
  });
  const makeRecord = async (state = {}) => {
    const id = randomUUID();
    ids.push(id);
    const now = new Date();
    await records.leads.insertOne({
      _id: id,
      fullName: "Test Visitor",
      email: "visitor@example.test",
      createdAt: now,
      description: "Help with our software.",
      interest: "AI Solutions",
      mobileNumber: "+1 202 555 0123",
    });
    await records.deliveries.insertOne({
      _id: id,
      status: "pending",
      nextAttempt: now,
      attempts: 0,
      createdAt: now,
      updatedAt: now,
      ...state,
    });
    return id;
  };
  process.env.GMAIL_USER = sender;
  process.env.CONTACT_NOTIFICATION_EMAIL = sender;
  process.env.RESEND_FROM_EMAIL = "";
  process.env.RESEND_API_KEY = "";
  assert.equal(mailConfig().success, false);
  process.env.GMAIL_APP_PASSWORD = key.match(/.{4}/g).join(" ");
  process.env.RESEND_FROM_EMAIL = sender;
  assert.equal(mailConfig().success, false);
  process.env.RESEND_FROM_EMAIL = "";
  assert.equal(mailConfig().data.provider, "gmail");
  let closed = 0;
  context.mock.method(nodemailer, "createTransport", (settings) => ({
    close() {
      closed += 1;
    },
    async sendMail(message) {
      calls.push({ settings, message });
      if (calls.length === 1)
        throw Object.assign(new Error("Rejected"), { responseCode: 451 });
      if (calls.length === 2) return { accepted: [sender], rejected: [] };
      throw Object.assign(new Error("Timeout"), { code: "ETIMEDOUT" });
    },
  }));
  const id = await makeRecord();
  const status = async (key) => (await records.deliveries.findOne({ _id: key })).status;
  const retry = (key) => deliver(key, sendNotification, true);
  assert.equal(await deliver(id), false);
  assert.equal(await status(id), "failed");
  assert.equal(await retry(id), true);
  assert.equal(await status(id), "sent");
  const { settings, message } = calls[0];
  assert.equal(settings.host, "smtp.gmail.com");
  assert.equal(settings.port, 465);
  assert.ok(settings.secure && settings.tls.rejectUnauthorized);
  assert.ok(settings.disableFileAccess && settings.disableUrlAccess);
  assert.deepEqual(settings.auth, { user: sender, pass: key });
  assert.equal(message.to, sender);
  assert.equal(message.from, sender);
  assert.equal(message.messageId, calls[1].message.messageId);
  assert.ok(
    message.text.includes("visitor@example.test") &&
      message.text.includes("+1 202 555 0123"),
  );
  assert.ok(!message.text.includes(key));
  const timeout = await makeRecord();
  assert.equal(await deliver(timeout), false);
  assert.equal(await status(timeout), "uncertain");
  assert.equal(await retry(timeout), false);
  const interrupted = await makeRecord({
    status: "sending",
    attempts: 1,
    provider: "gmail",
  });
  assert.equal(await deliver(interrupted), false);
  assert.equal(await status(interrupted), "uncertain");
  assert.equal(calls.length, 3);
  assert.equal(closed, 3);
});
