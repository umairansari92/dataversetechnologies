import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import { once } from "node:events";
import { after, before, test } from "node:test";
import next from "next";

const webApplication = next({ dev: false, hostname: "127.0.0.1" });
const server = createServer(webApplication.getRequestHandler());
let origin;
before(async () => {
  await webApplication.prepare();
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  origin = "http://127.0.0.1:" + server.address().port;
});
after(async () => {
  server.close();
  await webApplication.close();
});

test("The build includes the inquiry fields, five milestones, four scene posters and sample tools", () => {
  const homepage = readFileSync(".next/server/app/index.html", "utf8");
  assert.equal(homepage.match(/<h1\b/g)?.length, 1);
  for (const id of [
    "lab",
    "services",
    "work",
    "about",
    "industries",
    "process",
    "faq",
    "contact",
  ])
    assert.ok(homepage.includes('id="' + id + '"'));
  for (const name of [
    "ribbon",
    "web-development",
    "ai-solutions",
    "business-automation",
  ]) {
    assert.ok(homepage.includes('data-scene="' + name + '"'));
    const poster = readFileSync("public/scenes/" + name + ".webp");
    assert.equal(poster.toString("ascii", 8, 12), "WEBP");
    assert.ok(poster.length < 250 * 1024);
  }
  for (const field of [
    "fullName",
    "email",
    "company",
    "interest",
    "budget",
    "description",
  ])
    assert.ok(homepage.includes('name="' + field + '"'));
  for (const label of [
    "Discovery and consultation",
    "Strategy and planning",
    "Design and development",
    "Testing and quality assurance",
    "Deployment and support",
  ])
    assert.ok(homepage.includes(label));
});

test("Scene posters render without a toolbar or an active control before 3D loads", () => {
  for (const [route, count] of [
    ["index", 4],
    ["services", 3],
    ["about", 1],
  ]) {
    const page = readFileSync(".next/server/app/" + route + ".html", "utf8");
    const scenes = Array.from(
      page.matchAll(/<div [^>]*data-scene="[^"]+">([\s\S]*?)<\/div>/g),
    );
    assert.equal(scenes.length, count);
    for (const [, scene] of scenes) {
      assert.match(scene, /<img [^>]*alt="[^"]+"/);
      assert.match(scene, /<button [^>]*hidden[^>]*aria-label="[^"]+"[^>]*><\/button>/);
      assert.doesNotMatch(scene, /<svg|Drag to rotate/i);
    }
  }
});

const draft = {
  fullName: "Sample Visitor",
  email: "visitor@example.test",
  company: "",
  interest: "AI Solutions",
  budget: "",
  description: "Help visitors check booking times.",
  website: "",
};

function post(payload, headers = {}, query = "") {
  return fetch(origin + "/api/drafts/validate" + query, {
    method: "POST",
    headers: { "content-type": "application/json", origin, ...headers },
    body: typeof payload === "string" ? payload : JSON.stringify(payload),
  });
}
test("Draft validation accepts local input and never echoes the brief or claims delivery", async () => {
  for (const description of [
    draft.description,
    "x".repeat(900),
    "Help with a booking.\nسلام",
  ]) {
    const response = await post({ ...draft, description });
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("cache-control"), "no-store");
    assert.deepEqual(await response.json(), { success: true, data: { valid: true } });
  }
});
test("The route rejects cross-origin requests, unsupported input and oversized bodies", async () => {
  assert.equal((await post(draft, { origin: "https://other.example" })).status, 403);
  assert.equal((await post(draft, { "sec-fetch-site": "cross-site" })).status, 403);
  assert.equal((await post(draft, { "content-type": "text/plain" })).status, 415);
  assert.equal((await post("x".repeat(8193))).status, 413);
  assert.equal((await post(draft, {}, "?extra=true")).status, 400);
  assert.equal((await post("{")).status, 400);
  assert.equal((await fetch(origin + "/api/drafts/validate")).status, 405);
});
test("Validation rejects missing, malformed, unlisted, automated and extra fields", async () => {
  for (const changed of [
    { fullName: " " },
    { description: "x".repeat(901) },
    { email: "name@invalid" },
    { company: null },
    { website: "filled" },
    { budget: "unknown" },
    { interest: "unknown" },
    { extra: true },
    { fullName: "Sample\u0000Visitor" },
    { fullName: undefined },
  ]) {
    const response = await post({ ...draft, ...changed });
    assert.equal(response.status, 422);
    assert.equal((await response.json()).success, false);
  }
});
test("Repeated submissions share a bounded request limit", async () => {
  let response;
  for (let attempt = 0; attempt < 16; attempt++) {
    response = await post(draft);
    if (response.status === 429) break;
  }
  assert.equal(response.status, 429);
  assert.equal(response.headers.get("retry-after"), "60");
});
