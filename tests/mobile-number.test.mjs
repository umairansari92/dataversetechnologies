import assert from "node:assert/strict";
import { test } from "node:test";
import { origin, pageHtml } from "./site.mjs";

async function validate(mobileNumber) {
  return fetch(origin + "/api/drafts/validate", {
    method: "POST",
    headers: { origin, "content-type": "application/json" },
    body: JSON.stringify({
      fullName: "Sample Visitor",
      email: "visitor@example.test",
      mobileNumber,
      company: "",
      interest: "AI Solutions",
      budget: "",
      description: "Help our customers track orders.",
      website: "",
    }),
  });
}

test("The homepage links to Contact with one optional telephone input", async () => {
  const homepage = await pageHtml("/");
  assert.match(homepage, /id="contact"[^>]*>[\s\S]*?href="\/contact"/);
  const contact = await pageHtml("/contact");
  const inputs = contact.match(/<input\b[^>]*name="mobileNumber"[^>]*>/g);
  assert.equal(inputs?.length, 1);
  assert.match(inputs[0], /type="tel"/i);
  assert.match(inputs[0], /autocomplete="tel"/i);
  assert.doesNotMatch(inputs[0], /\brequired\b/);
});

test("Draft review accepts an omitted, empty, local or international number without echoing it", async () => {
  for (const number of [
    undefined,
    "",
    "   ",
    "0300-1234567",
    "+92 300 1234567",
    "+1 (202) 555-0123",
    "1234567",
    "+123456789012345",
  ]) {
    const response = await validate(number);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("cache-control"), "no-store");
    assert.deepEqual(await response.json(), { success: true, data: { valid: true } });
  }
});

test("Invalid mobile numbers fail server validation even without a browser", async () => {
  for (const number of [
    null,
    12345678,
    "123456",
    "1234567890123456",
    "1234abc5678",
    "1234567\n",
    " ".repeat(26) + "1234567",
  ]) {
    const response = await validate(number);
    assert.equal(response.status, 422);
    assert.equal((await response.json()).error.code, "VALIDATION_ERROR");
  }
});
