---
name: seo-review
description: Reviews public pages, metadata, sitemap, robots.txt, structured data, semantic HTML, and Core Web Vitals signals. Use when adding or updating public website routes or preparing launch.
---

# SEO Review Skill

## Purpose

Ensure DataVerse Technologies public pages are crawlable, fast, properly structured, and aligned with international organic search intent.

## Steps

1. Review [09-seo-accessibility.md](../../rules/09-seo-accessibility.md), [docs/16-seo-strategy.md](../../../docs/16-seo-strategy.md), and [docs/32-seo-technical-audit.md](../../../docs/32-seo-technical-audit.md).
2. Verify every indexable public route defines unique `title`, `description`, descriptive URL, canonical URL, Open Graph metadata, crawlable HTML links, and single `<h1>` with logical heading hierarchy.
3. Check JavaScript SEO: confirm primary public content renders in server HTML/SSG/ISR (not gated behind client-only fetches).
4. Verify `src/app/sitemap.ts` includes only canonical published public URLs (no drafts, archives, previews, `/admin/`, or `/api/`).
5. Verify `src/app/robots.ts` blocks `/admin/` and `/api/` **and** confirm admin routes enforce server-side auth + `noindex, nofollow` (`robots.txt` is not access control).
6. Verify Schema.org structured data uses only visible, verified facts — zero fake ratings, reviews, awards, or addresses.
7. Verify images use `next/image` with meaningful `alt` text and optimized formats, and check HTTP status codes (`200`/`301`/`404`/`410`) and redirect chains.
8. Review Core Web Vitals targets (`LCP ≤ 2.5s`, `INP ≤ 200ms`, `CLS ≤ 0.1` at p75) and WCAG 2.2 AA accessibility.

## Required Checks

- Zero accidental `noindex` on public pages; guaranteed `noindex` + auth on admin routes.
- No duplicate titles/descriptions, doorway pages, thin content, or fake keyword claims.
- Never promise rankings or guaranteed indexing.

## Deliverables

- SEO technical audit report listing passes, issues found, unverified items, and concrete improvements.
