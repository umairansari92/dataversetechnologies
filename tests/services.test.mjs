import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

// Exercise the rendered output of the installed Next.js build without a browser.
const html = readFileSync(".next/server/app/services.html", "utf8");
const content = html.match(/<main\b[\s\S]*?<\/main>/)?.[0];
assert.ok(content, "Run npm run build and check the Services landmark");

test("Services is discoverable and all six detail pages have static links", () => {
  const homepage = readFileSync(".next/server/app/index.html", "utf8");
  const header = homepage.match(/<header\b[\s\S]*?<\/header>/)?.[0];
  assert.match(header, /href="\/services"/);
  assert.equal(content.match(/<h1\b/g)?.length, 1);
  const links = Array.from(
    content.matchAll(/<a\b[^>]* href="(\/services\/[^"]+)"/g),
    (match) => match[1],
  );
  assert.deepEqual(links, [
    "/services/website-development",
    "/services/custom-web-applications",
    "/services/ai-chatbots-agents",
    "/services/ai-integration",
    "/services/business-automation",
    "/services/business-management-software",
  ]);
  for (const slug of ["web-development", "ai-solutions", "business-automation"]) {
    assert.ok(content.includes('href="#division-' + slug + '"'));
    assert.ok(content.includes('id="division-' + slug + '"'));
  }
});

test("Examples use local controls without submission or upload fields", () => {
  assert.equal(content.match(/<figure\b/g)?.length, 3);
  assert.doesNotMatch(
    content,
    /<(?:form|input|textarea|iframe|embed|object|script)\b|contenteditable=|formaction=/i,
  );
  for (const [button] of content.matchAll(/<button\b[^>]*>/g)) {
    assert.match(button, /type="button"/);
  }
  for (const [, url] of content.matchAll(/ (?:src|href)="([^"]+)"/g)) {
    assert.match(url, /^(?:#[a-z0-9-]+|\/(?!\/)[a-z0-9/#.-]+)$/);
  }
});

test("Indexing policy matches the target build", () => {
  const robots = html.match(/<meta name="robots" content="([^"]+)"/)?.[1];
  assert.equal(
    robots,
    process.env.VERCEL_ENV === "preview" ? "noindex, nofollow" : "index, follow",
  );
});
