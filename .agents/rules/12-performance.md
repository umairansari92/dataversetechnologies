---
trigger: model_decision
description: Core Web Vitals, bundle size, image optimization, and server performance guidelines.
---

# 12 — Performance Rules

- Target official Google Core Web Vitals **at the 75th percentile (p75) of real-user field visits**: `LCP ≤ 2.5s`, `INP ≤ 200ms`, `CLS ≤ 0.1` (distinguish lab Lighthouse tests from CrUX field data).
- Default to Server Components and static generation / ISR for public pages to minimize client JavaScript.
- Optimize images via `next/image` (AVIF/WebP configured in `next.config.ts`); never serve multi-megabyte raw PNGs from `legacy/img/` directly in production pages.
- Avoid redundant third-party scripts (the legacy site loaded Font Awesome 3x and jQuery 2x — do not repeat this).
- Load analytics, chat widgets, or heavy embeds lazily after interaction or with non-blocking strategies once approved.
- Keep fonts self-hosted/optimized via `next/font/google`.
- Add database indexes for all frequent queries and paginate list views with bounded limits.
- Track budgets in [docs/18-performance-budget.md](../../docs/18-performance-budget.md).
