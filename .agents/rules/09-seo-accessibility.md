---
trigger: model_decision
description: Technical SEO (Google Search Essentials, JS SEO, structured data), people-first content, and WCAG 2.2 AA accessibility rules.
---

# 09 — SEO & Accessibility Rules

- Follow Google Search Essentials, JavaScript SEO, and spam policies — never invent ranking factors, keyword volumes, or guarantee search rankings.
- Every indexable public page must have unique `title`, `description`, descriptive URL, canonical URL, Open Graph metadata, crawlable HTML links, and single `<h1>` with logical heading order.
- Draft, archived, preview, `/admin/**`, and `/api/**` routes must stay excluded from `src/app/sitemap.ts` and carry `noindex, nofollow` (plus server-side auth — `robots.txt` is **not** access control).
- Use Schema.org structured data (`Organization`, `WebSite`, `WebPage`, `Service`, `Article`/`BlogPosting`, `BreadcrumbList`, `Person` where genuinely appropriate) using only visible, verified facts — no fake reviews, ratings, awards, or addresses.
- Avoid duplicate/doorway regional pages and low-value mass-generated AI articles.
- Target **WCAG 2.2 Level AA**: `4.5:1` normal text contrast, keyboard navigation, visible focus appearance, target sizing, accessible authentication, semantic HTML, paired `<label>`s, descriptive `alt` text, and `prefers-reduced-motion`.
- Reference [docs/16-seo-strategy.md](../../docs/16-seo-strategy.md), [docs/32-seo-technical-audit.md](../../docs/32-seo-technical-audit.md), and [docs/17-accessibility.md](../../docs/17-accessibility.md).
