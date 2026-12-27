# 16 — SEO Strategy

## Purpose

Defines the technical and content SEO foundation for attracting qualified international organic traffic.

> **Important:** Next.js supports strong technical SEO, but rankings depend on useful content, search intent alignment, site quality, performance, and authority — not framework choice alone.

## Technical SEO Foundation

- **Current (Phase 1):** `src/app/layout.tsx` base Metadata API, `src/app/robots.ts` (disallowing `/admin/` and `/api/`), `src/app/sitemap.ts` (baseline root URL).
- **Planned (Phases 4–11):**
  - Unique `title`, `description`, canonical URL, and Open Graph / Twitter metadata on every public page.
  - Dynamic `generateMetadata` for `/services/[slug]`, `/projects/[slug]`, and `/blog/[slug]`.
  - Dynamic `sitemap.ts` populated automatically from published projects, services, industries, and blog posts.
  - JSON-LD structured data: `Organization`, `Service`, `BreadcrumbList`, `Article`, and `FAQPage` (where real FAQs exist).
  - Strict `noindex, nofollow` on all `/admin/**` routes and preview/draft URLs.
  - Clean URL slugs, internal linking between services ↔ industries ↔ case studies ↔ contact/quote.
  - Google Search Console verification & sitemap submission at launch.

## Content SEO Priorities

- Dedicated, search-intent-focused pages for each of the 6 core services rather than one generic "Services" wall of text.
- Deep case studies explaining verified business problem → solution → architecture → actual outcome.
- Original, helpful, expert-informed Blog / Insights articles — **no** mass-generated low-value AI articles or keyword stuffing.
- English-first international SEO; use `hreflang` only if genuinely localized regional versions are launched (no duplicate doorway country pages).

See [32-seo-technical-audit.md](./32-seo-technical-audit.md) for the full search-intent matrix, official Google references, technical checklist, Core Web Vitals thresholds, and SEO release gate.
