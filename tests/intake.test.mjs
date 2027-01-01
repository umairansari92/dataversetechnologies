import assert from "node:assert/strict";
import { test, after } from "node:test";
import { MongoClient } from "mongodb";
import { origin } from "./site.mjs";

const database = new MongoClient(process.env.MONGODB_URI);
const records = database.db(process.env.MONGODB_DATABASE);
after(() => database.close());
const example = {
  email: "submission@example.test",
  fullName: "Sample Visitor",
  company: "",
  interest: "AI Solutions",
  mobileNumber: "+1 202 555 0123",
  description: "Build a searchable product guide.",
  budget: "",
  website: "",
};
const post = (fields, source = origin) =>
  fetch(origin + "/api/inquiries", {
    method: "POST",
    headers: { origin: source, "Content-Type": "application/json" },
    body: JSON.stringify(fields),
  });
test("Intake validates origin and fields, persists one lead and one durable notification on concurrent requests", async () => {
  assert.equal((await post(example, "https://other.example")).status, 403);
  for (const change of [
    { email: { $gt: "" } },
    { website: "filled" },
    { mobileNumber: "no" },
    { status: "CLOSED" },
    { description: "https://".repeat(6) },
  ])
    assert.equal((await post({ ...example, ...change })).status, 422);
  const responses = await Promise.all([post(example), post(example)]);
  assert.deepEqual(responses.map((result) => result.status).sort(), [200, 201]);
  for (const result of responses)
    assert.deepEqual(await result.json(), { success: true, data: { received: true } });
  const leads = await records
    .collection("inquiries")
    .find({ email: example.email })
    .toArray();
  assert.equal(leads.length, 1);
  assert.equal(leads[0].mobileNumber, example.mobileNumber);
  assert.equal(leads[0].status, "NEW");
  const outbox = records.collection("notifications");
  for (let count = 0; count < 50; count++) {
    if ((await outbox.findOne({ _id: leads[0]._id }))?.status === "failed") break;
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  assert.equal((await outbox.findOne({ _id: leads[0]._id })).status, "failed");
  assert.equal(
    await records.collection("inquiries").countDocuments({ _id: leads[0]._id }),
    1,
  );
});
