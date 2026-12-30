import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { pageHtml } from "./site.mjs";

// Exercise the rendered output of the installed Next.js build without a browser.
const html = await pageHtml("/services");
const demos = await pageHtml("/interactive-demos");
const demoContent = demos.match(/<main\b[\s\S]*?<\/main>/)?.[0];
assert.ok(demoContent, "Run npm run build and check the Interactive Demos landmark");
const content = html.match(/<main\b[\s\S]*?<\/main>/)?.[0];
assert.ok(content, "Run npm run build and check the Services landmark");

test("Services is discoverable and all six detail pages have static links", async () => {
  const homepage = await pageHtml("/");
  const header = homepage.match(/<header\b[\s\S]*?<\/header>/)?.[0];
  assert.match(header, /href="\/services"/);
  assert.match(header, /href="\/interactive-demos"/);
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

test("Services links to the standalone software demos", () => {
  assert.doesNotMatch(content, /id="lab"|Book a studio tour|<figure\b/);
  assert.match(content, /href="\/interactive-demos"[^>]*>Try the demos/);
  assert.equal(demoContent.match(/<h1\b/g)?.length, 1);
  assert.equal(demoContent.match(/<figure\b/g)?.length, 4);
  for (const id of ["web", "automation", "chatbot", "saas"]) {
    assert.ok(demoContent.includes('aria-controls="demo-' + id + '"'));
    assert.ok(demoContent.includes('id="demo-' + id + '"'));
  }
  assert.match(demoContent, /Sample data only/);
  assert.match(demoContent, /Reset demo/);
  assert.match(demoContent, /aria-haspopup="dialog"[^>]*>Discuss this service/);
  assert.match(demoContent, /href="\/contact"[^>]*>Other ways to contact us/);
  const sitemap = readFileSync(".next/server/app/sitemap.xml.body", "utf8");
  if (sitemap.includes("<loc>")) assert.match(sitemap, /\/interactive-demos<\/loc>/);
});

test("The four service demos identify the software and explain its business use", () => {
  assert.doesNotMatch(
    demoContent,
    /studio|cinema|experience lab|AC repair|office cleaning|<img\b/i,
  );
  const samples = [
    ["Web Applications", "Sales dashboard", "Sample data"],
    ["AI Automation", "Inquiry routing", "Simulated AI workflow"],
    ["Chatbot Development", "DataVerse assistant", "Preset replies"],
    ["SaaS Development", "Subscription manager", "Example pricing in USD"],
  ];
  const figures = [...demoContent.matchAll(/<figure\b[\s\S]*?<\/figure>/g)];
  assert.equal(figures.length, samples.length);
  for (const [index, [label, title, disclosure]] of samples.entries()) {
    const figure = figures[index][0];
    assert.ok(demoContent.includes(label));
    assert.ok(figure.includes(title));
    assert.ok(figure.includes(disclosure));
    assert.match(figure, /For your business/);
  }
  assert.match(demoContent, /aria-label="Daily revenue in April"/);
  assert.match(demoContent, /No live AI, payments or external messages/);
});

test("Services and demos use local controls without submission or upload fields", () => {
  for (const page of [content, demoContent]) {
    assert.doesNotMatch(
      page,
      /<(?:form|input|textarea|iframe|embed|object|script)\b|contenteditable=|formaction=/i,
    );
    for (const [button] of page.matchAll(/<button\b[^>]*>/g)) {
      assert.match(button, /type="button"/);
    }
    for (const [, url] of page.matchAll(/ (?:src|href)="([^"]+)"/g)) {
      assert.match(url, /^(?:#[a-z0-9-]+|\/(?!\/)[a-z0-9/#.-]+)$/);
    }
  }
});

test("Indexing policy matches the target build", () => {
  for (const page of [html, demos]) {
    const robots = page.match(/<meta name="robots" content="([^"]+)"/)?.[1];
    assert.equal(
      robots,
      process.env.VERCEL_ENV === "preview" ? "noindex, nofollow" : "index, follow",
    );
  }
});
