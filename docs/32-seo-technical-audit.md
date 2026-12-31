# 32 — SEO Technical Audit & Standards

## Purpose

Operationalizes authoritative Google Search Central and Schema.org guidance into concrete engineering, content, and release-gate requirements for **DataVerse Technologies**.

> **Honesty Rule:** Never invent search volume, keyword difficulty, or Google ranking factors, and never guarantee rankings or indexing.

## Authoritative SEO References (Reviewed: 2026-12-27)

| Reference                      | Official Source                                                                                                                                                                      |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Google Search Essentials       | [developers.google.com/search/docs/essentials](https://developers.google.com/search/docs/essentials)                                                                                 |
| SEO Starter Guide              | [developers.google.com/search/docs/fundamentals/seo-starter-guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)                                         |
| People-First Helpful Content   | [developers.google.com/search/docs/fundamentals/creating-helpful-content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)                           |
| JavaScript SEO Basics          | [developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) |
| Spam Policies                  | [developers.google.com/search/docs/essentials/spam-policies](https://developers.google.com/search/docs/essentials/spam-policies)                                                     |
| Core Web Vitals (`web.dev`)    | [web.dev/articles/vitals](https://web.dev/articles/vitals)                                                                                                                           |
| Schema.org Vocabulary          | [schema.org](https://schema.org/)                                                                                                                                                    |
| Next.js Metadata API & Sitemap | `node_modules/next/dist/docs/`                                                                                                                                                       |

## Search Intent Matrix (Quantitative Research Pending)

Before writing final service copy, conduct real keyword research and fill verified data without inventing volumes:

| Division / Topic                                      | Intent Type                | Target Page Concept                             |
| ----------------------------------------------------- | -------------------------- | ----------------------------------------------- |
| Business website development & redesign               | Commercial / Transactional | `/services/website-development-modernization`   |
| Custom web applications / SaaS portals                | Commercial / Transactional | `/services/custom-web-applications`             |
| AI chatbots & AI agents for businesses                | Commercial / Transactional | `/services/ai-chatbots-ai-agents`               |
| AI integration & system/API integration               | Commercial / Transactional | `/services/ai-integration-system-integration`   |
| Business process automation workflows                 | Commercial / Transactional | `/services/business-process-automation`         |
| Custom business management software (CRM, school, HR) | Commercial / Transactional | `/services/custom-business-management-software` |
| Industry solutions & real case studies                | Commercial / Informational | `/industries`, `/projects/[slug]`               |
| Guides on web modernization, AI, automation           | Informational              | `/insights` or `/blog` (`PEN-006`)              |
| DataVerse Technologies / Umair                        | Brand                      | `/`, `/about`                                   |

## Technical SEO & JavaScript SEO Checklist

- [ ] Primary content rendered in initial HTML (SSR/SSG/ISR — not hidden behind client-only fetches).
- [ ] Unique `title`, `meta description`, canonical URL, and Open Graph tags on every indexable page.
- [ ] Single `<h1>`, logical heading hierarchy, crawlable `<a href>` internal links.
- [ ] Descriptive lowercase URL slugs; proper HTTP status codes (`200`, `301`, `404`, `410`).
- [ ] Dynamic XML sitemap (`sitemap.ts`) containing **only** canonical published public URLs.
- [ ] `robots.ts` disallows `/admin/` and `/api/`; admin/draft/preview routes carry `noindex, nofollow` **and** server-side authentication (`robots.txt` is not access control).
- [ ] Schema.org JSON-LD (`Organization`, `WebSite`, `WebPage`, `Service`, `Article`/`BlogPosting`, `BreadcrumbList`, `Person` where genuinely appropriate) validated with official testing tools using only visible, factual data.
- [ ] English-first metadata; `hreflang` only if genuinely localized regional versions are launched (no duplicate doorway country pages).
- [ ] Google Search Console verification, indexing diagnostics, and sitemap submission post-launch.

## Core Web Vitals (p75 Real-User Field Thresholds)

- **LCP (Loading):** Good `≤ 2.5s` · Needs Improvement `2.5s–4.0s` · Poor `> 4.0s`
- **INP (Responsiveness):** Good `≤ 200ms` · Needs Improvement `200ms–500ms` · Poor `> 500ms`
- **CLS (Visual Stability):** Good `≤ 0.1` · Needs Improvement `0.1–0.25` · Poor `> 0.25`
- Evaluated at the **75th percentile (p75)** of real-world visits (CrUX). Always distinguish lab tests (Lighthouse) from field data.

## SEO Release Gate

All public releases must confirm: unique metadata, valid canonicals, accurate sitemap, correct `robots.txt` & `noindex` directives, crawlable server HTML, validated structured data, clean HTTP status codes/redirects, mobile rendering check, Core Web Vitals check, and zero fake proof/doorway/thin content.
