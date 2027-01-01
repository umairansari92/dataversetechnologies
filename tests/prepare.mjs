import { projects } from "../src/lib/projects.ts";
import { randomUUID } from "node:crypto";
import assert from "node:assert/strict";
import { TOTP, Secret } from "otpauth";
import { provision, recoveryDigest } from "../src/server/security/credentials.ts";
import { tables } from "../src/server/db/index.ts";
assert.equal(process.env.MONGODB_DATABASE, "dvtest");
assert.match(
  process.env.MONGODB_URI,
  /^mongodb:\/\/127\.0\.0\.1:\d+\/\?replicaSet=dvtest$/,
);
try {
  const generator = new TOTP({ secret: Secret.fromHex(process.env.TEST_OTP) });
  const create = () =>
    provision(
      "Test Owner",
      "owner@example.test",
      process.env.TEST_OWNER_PASSWORD,
      generator,
      generator.generate(),
    );
  const codes = await create();
  assert.equal(codes.length, 8);
  await assert.rejects(create);
  const records = await tables();
  const owner = await records.users.findOne({ role: "owner" });
  assert.ok(owner.passwordHash.startsWith("$argon2id$"));
  assert.ok(!JSON.stringify(owner).includes(generator.secret.base32));
  assert.ok(!JSON.stringify(owner).includes(codes[0]));
  await records.users.updateOne(
    { _id: owner._id },
    { $set: { counter: 0, recovery: [recoveryDigest(process.env.TEST_RECOVERY)] } },
  );
  const now = new Date();
  await records.projects.insertMany(
    projects.map((item, index) => ({
      _id: randomUUID(),
      slug: item.slug,
      title: item.title,
      category: item.category,
      tagline: item.summary,
      kind: item.status,
      features: item.features,
      technologies: item.technologies,
      images: [],
      revision: 1,
      createdAt: now,
      updatedAt: now,
      publishedAt: now,
      displayOrder: index,
      status: "published",
      isFeatured: true,
      liveUrl: "https://example.test/" + item.slug,
      githubUrl: "",
      linkedinUrl: "",
      seoTitle: "",
      seoDescription: "",
    })),
  );
} finally {
  if (globalThis.dvMongo) await (await globalThis.dvMongo).client.close();
}
