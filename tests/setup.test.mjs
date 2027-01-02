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
}

async function noBuiltInProjects() {
  const [home, portfolio, sitemap] = await Promise.all(
    ["/", "/portfolio", "/sitemap.xml"].map(pageHtml),
  );
  for (const body of [home, portfolio, sitemap]) {
    assert.doesNotMatch(
      body,
      /cvifypro|edu-liaquatabad|nikhaar|lifesync-hub|Ansari Cattle Farm|src="\/work\//i,
    );
  }
  for (const slug of ["cvifypro", "nikhaar", "lifesync-hub", "edu-liaquatabad"]) {
    assert.equal((await fetch(origin + "/portfolio/" + slug)).status, 404);
  }
  return { home, portfolio, sitemap };
}

test("Setup has no built-in projects, empty sections or missing section targets", async () => {
  process.env.DATAVERSE_MODE = "setup";
  const { home, portfolio, sitemap } = await noBuiltInProjects();
  assert.doesNotMatch(
    home + portfolio,
    /id="work-heading"|href="#work"|href="\/portfolio\//,
  );
  assert.doesNotMatch(sitemap, /\/portfolio\//);
  assert.match(portfolio, /href="#product-demos"/);
  assert.match(portfolio, /id="product-demos"/);
  assert.equal((await fetch(origin + "/portfolio/fixture-a")).status, 404);
});

test("Default setup keeps manual draft review available without a database", async () => {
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

test("Admin mode publishes only database projects and keeps inquiries manual", async () => {
  process.env.MONGODB_URI = uri;
  process.env.DATAVERSE_MODE = "setup";
  await manualOnly();
  assert.equal((await post("/api/admin/session/login", {})).status, 503);
  process.env.DATAVERSE_MODE = "admin";
  await manualOnly();
  assert.match(await pageHtml("/admin/login"), /<form/);
  const { home, portfolio, sitemap } = await noBuiltInProjects();
  assert.ok(home.includes('href="/portfolio/fixture-b"'));
  assert.ok(portfolio.includes('href="/portfolio/fixture-a"'));
  if (
    process.env.VERCEL_ENV === "production" &&
    process.env.VERCEL_PROJECT_PRODUCTION_URL
  )
    assert.ok(sitemap.includes("/portfolio/fixture-a</loc>"));
  const detail = await pageHtml("/portfolio/fixture-a");
  assert.ok(detail.includes('href="https://example.test/fixture-a"'));
  assert.equal((await fetch(origin + "/portfolio?page=9999")).status, 404);
});

test("Active mode retains database projects and enables direct intake only while configured", async () => {
  process.env.MONGODB_URI = uri;
  process.env.DATAVERSE_MODE = "active";
  assert.equal(
    (await post("/api/drafts/validate", example)).headers.get("X-Inquiry-Delivery"),
    "direct",
  );
  const published = await pageHtml("/portfolio/fixture-a");
  assert.ok(published.includes('href="https://example.test/fixture-a"'));
  assert.ok(!published.includes("/work/"));
  delete process.env.MONGODB_URI;
  assert.equal((await fetch(origin + "/portfolio/fixture-a")).status, 404);
  assert.doesNotMatch(await pageHtml("/"), /id="work-heading"/);
  assert.equal((await post("/api/inquiries", example)).status, 503);
});
