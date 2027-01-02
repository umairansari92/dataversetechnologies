import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import postcss from "postcss";
import sharp from "sharp";
import { origin, pageHtml } from "./site.mjs";
const homepage = await pageHtml("/");
const contact = await pageHtml("/contact");
const about = await pageHtml("/about");

test("The homepage goes directly from the hero to services and keeps featured work", () => {
  const sections = Array.from(
    homepage.matchAll(/<section\b[^>]*>/g),
    (match) => match[0],
  );
  assert.match(sections[0], /aria-labelledby="hero-heading"/);
  assert.match(sections[1], /id="services"/);
  assert.doesNotMatch(homepage, /aria-label="Project experience"|Technologies we use/);
  assert.match(homepage, /id="work-heading"/);
});

test("The company leads About and only the CEO message carries a portrait", async () => {
  const main = about.match(/<main\b[\s\S]*?<\/main>/)?.[0];
  assert.ok(main);
  assert.match(main, /<h1[^>]*>DataVerse Technologies<\/h1>/);
  const note = main.match(/<aside[^>]*id="ceo-message"[\s\S]*?<\/aside>/)?.[0];
  assert.ok(note);
  assert.match(note, /alt="Portrait of Umair"/);
  const portrait = note.match(/<img\b[^>]*src="\/home\/umair.webp"[^>]*>/)?.[0];
  assert.ok(portrait);
  const { width, height } = await sharp("public/home/umair.webp").metadata();
  assert.ok(width > height);
  assert.ok(portrait.includes(`width="${width}"`));
  assert.ok(portrait.includes(`height="${height}"`));
  assert.match(note, /Founder &amp; CEO/);
  assert.equal(main.match(/src="\/home\/umair.webp"/g)?.length, 1);
  const companyCopy = main.replace(note, "").replace(/<[^>]+>/g, " ");
  assert.doesNotMatch(companyCopy, /\b(Umair|I|my|me)\b/i);
  assert.doesNotMatch(homepage, /src="\/home\/umair.webp"|href="\/founder"/);
  assert.match(homepage, /id="about"[^>]*>[\s\S]*?href="\/about"/);
  assert.match(main, /id="working-together"/);
  for (const target of [
    "/portfolio",
    "/process",
    "/contact",
    "/services#division-web-development",
    "/services#division-ai-solutions",
    "/services#division-business-automation",
  ]) {
    assert.ok(main.includes('href="' + target + '"'), target);
  }
});

test("Existing founder links open the CEO message on About", async () => {
  const response = await fetch(origin + "/founder", { redirect: "manual" });
  assert.equal(response.status, 308);
  assert.equal(response.headers.get("location"), "/about#ceo-message");
  const sitemap = await pageHtml("/sitemap.xml");
  assert.doesNotMatch(sitemap, /\/founder<\/loc>/);
});

test("The public site includes seven milestones, the inquiry, five posters and the sample tools", async () => {
  assert.ok((await pageHtml("/portfolio")).includes('id="lab"'));
  assert.ok(contact.includes('id="faq"'));
  assert.doesNotMatch(homepage, /id="lab"|Book a studio tour/);
  let position = -1;
  for (const id of [
    "hero-heading",
    "services",
    "solutions",
    "work",
    "about",
    "process",
    "industries",
    "insights",
    "contact",
  ]) {
    const nextPosition = homepage.indexOf('id="' + id + '"');
    assert.ok(nextPosition > position, id);
    position = nextPosition;
  }
  assert.equal(homepage.match(/<h1\b/g)?.length, 1);
  for (const name of [
    "world",
    "ribbon",
    "web-development",
    "ai-solutions",
    "business-automation",
  ]) {
    assert.ok(
      (name === "ribbon" ? about : homepage).includes('data-scene="' + name + '"'),
    );
    const poster = readFileSync("public/scenes/" + name + ".webp");
    assert.equal(poster.toString("ascii", 8, 12), "WEBP");
    assert.ok(poster.length < 250 * 1024);
  }
  for (const field of [
    "fullName",
    "email",
    "mobileNumber",
    "company",
    "interest",
    "budget",
    "description",
  ])
    assert.ok(contact.includes('name="' + field + '"'));
  for (const label of [
    "Discovery",
    "Planning",
    "Design",
    "Development",
    "Testing",
    "Launch",
    "Support",
  ])
    assert.ok(homepage.includes(label));
});

test("Scene posters render without a toolbar or an active control before 3D loads", async () => {
  for (const [route, count] of [
    ["", 4],
    ["services", 3],
    ["about", 1],
  ]) {
    const page = await pageHtml("/" + route);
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

test("Every rendered page has a fresh nonce and restrictive script policy", async () => {
  const nonces = new Set();
  for (const path of ["/", "/", "/services", "/portfolio/fixture-a"]) {
    const response = await fetch(origin + path);
    const policy = response.headers.get("content-security-policy");
    const nonce = policy?.match(/'nonce-([^']+)'/)?.[1];
    assert.ok(nonce);
    assert.match(policy, /frame-ancestors 'none'/);
    assert.doesNotMatch(
      policy.split(";").find((segment) => segment.includes("script-src ")),
      /unsafe-inline|unsafe-eval/,
    );
    assert.equal(response.headers.get("x-content-type-options"), "nosniff");
    assert.equal(response.headers.get("x-frame-options"), "DENY");
    const markup = await response.text();
    assert.ok(markup.includes('nonce="' + nonce + '"'));
    assert.ok(!nonces.has(nonce));
    nonces.add(nonce);
  }
});

test("Projects and insights have working public detail pages and unique titles", async () => {
  const titles = new Set();
  for (const [directory, count] of [
    ["portfolio", 4],
    ["insights", 5],
  ]) {
    const paths = new Set(
      Array.from(
        homepage.matchAll(new RegExp('href="(/' + directory + '/[a-z-]+)"', "g")),
        (link) => link[1],
      ),
    );
    assert.equal(paths.size, count);
    for (const path of paths) {
      const page = await pageHtml(path);
      assert.equal(page.match(/<h1\b/g)?.length, 1);
      const title = page.match(/<title>(.*?)<\/title>/)?.[1];
      assert.ok(title && !titles.has(title));
      titles.add(title);
      assert.ok(page.includes('href="/contact"'));
    }
  }
});

test("There is no public upload or private data endpoint", async () => {
  const response = await fetch(origin + "/api/admin/media", { method: "POST" });
  assert.ok([404, 405].includes(response.status));
});

test("Theme cookies select a complete server-rendered palette and default to charcoal", async () => {
  for (const [preference, expected] of [
    ["sage", "sage"],
    ["charcoal", "charcoal"],
    ["invalid", "charcoal"],
    ["", "charcoal"],
  ]) {
    const response = await fetch(origin + "/", {
      headers: { cookie: "dv-theme=" + preference },
    });
    const markup = await response.text();
    assert.equal(response.status, 200);
    assert.ok(markup.includes('data-theme="' + expected + '"'));
    assert.match(markup, /<html[^>]*data-theme-effect="dissolve"/);
    assert.match(markup, /Switch to muted green/);
    assert.match(markup, /Switch to charcoal/);
    assert.doesNotMatch(response.headers.get("cache-control") ?? "", /\bpublic\b/);
  }
});

test("Theme text and surfaces share one continuous one-second dissolve", () => {
  const styles = postcss.parse(readFileSync("src/app/theme-transition.css", "utf8"));
  const dissolve = styles.nodes.find((rule) => rule.params === "theme-dissolve");
  assert.ok(dissolve);
  // Extra stops at 49.99% and 50% used to switch the ink in a single frame.
  assert.deepEqual(
    dissolve.nodes.map((frame) => [frame.selector, frame.first.value]),
    [
      ["from", "0"],
      ["to", "1"],
    ],
  );
  const rules = new Map();
  styles.walkRules((rule) => {
    rules.set(
      rule.selector,
      Object.fromEntries(rule.nodes.map((node) => [node.prop, node.value])),
    );
  });
  const root = rules.get(":root");
  assert.equal(root["--dissolve-time"], "1000ms");
  const reveal = rules.get(
    ':root[data-theme-reveal="dissolve"]::view-transition-new(root)',
  );
  assert.equal(
    reveal.animation,
    "theme-dissolve var(--dissolve-time) var(--dissolve-ease) both",
  );
  const fallback = rules.get(':root[data-theme-reveal="fade"]');
  assert.equal(fallback["transition-duration"], "var(--dissolve-time)");
  assert.equal(fallback["transition-timing-function"], "var(--dissolve-ease)");
  const colors = postcss.list.comma(fallback["transition-property"]);
  for (const token of [
    "--background",
    "--foreground",
    "--foreground-muted",
    "--accent",
  ]) {
    assert.ok(colors.includes(token), token);
    assert.ok(
      styles.nodes.some((rule) => rule.name === "property" && rule.params === token),
      token,
    );
  }
});
