import assert from "node:assert/strict";
import { test } from "node:test";
import { origin, pageHtml } from "./site.mjs";

const uri = process.env.MONGODB_URI;
const example = {
  email: "visitor@example.test",
  fullName: "Sample Visitor",
  company: "",
  interest: "AI Solutions",
  mobileNumber: "+1 202 555 0123",
  description: "Build a searchable product guide.",
  budget: "",
  website: "",
};
function post(path, body) {
  return fetch(origin + path, {
    method: "POST",
    headers: { origin, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}
async function manualOnly() {
  const draft = await post("/api/drafts/validate", example);
  assert.equal(draft.status, 200);
  assert.equal(draft.headers.get("X-Inquiry-Delivery"), "manual");
  assert.equal((await post("/api/inquiries", example)).status, 503);
  const portfolio = await pageHtml("/portfolio");
  for (const slug of ["cvifypro", "nikhaar", "lifesync-hub", "edu-liaquatabad"]) {
    assert.ok(portfolio.includes('href="/portfolio/' + slug + '"'));
  }
  assert.match(await pageHtml("/portfolio/nikhaar"), /src="\/work\/nikhaar\.webp"/);
}
test("Default setup keeps public work and draft review available without a database", async () => {
  delete process.env.DATAVERSE_MODE;
  delete process.env.MONGODB_URI;
  await manualOnly();
  const login = await pageHtml("/admin/login");
  assert.match(login, /Sign-in is unavailable/);
  assert.doesNotMatch(login, /<form/);
  assert.equal((await post("/api/admin/session/login", {})).status, 503);
  assert.equal((await post("/api/admin/projects", {})).status, 503);
  const response = await fetch(origin + "/admin", { redirect: "manual" });
  assert.equal(response.headers.get("location"), "/admin/login");
});
test("Configuring credentials alone does not activate the CMS or accept inquiries", async () => {
  process.env.MONGODB_URI = uri;
  process.env.DATAVERSE_MODE = "setup";
  await manualOnly();
  assert.equal((await post("/api/admin/session/login", {})).status, 503);
  process.env.DATAVERSE_MODE = "admin";
  await manualOnly();
  assert.match(await pageHtml("/admin/login"), /<form/);
  process.env.DATAVERSE_MODE = "active";
  assert.equal(
    (await post("/api/drafts/validate", example)).headers.get("X-Inquiry-Delivery"),
    "direct",
  );
  // The test migration supplies the same slug with a test-only URL and no cover.
  const published = await pageHtml("/portfolio/nikhaar");
  assert.ok(published.includes('href="https://example.test/nikhaar"'));
  assert.ok(!published.includes("/work/nikhaar.webp"));
  delete process.env.MONGODB_URI;
  assert.equal((await fetch(origin + "/portfolio/nikhaar")).status, 404);
  assert.equal((await post("/api/inquiries", example)).status, 503);
});
