# 18 — Performance Budget

## Purpose

Establishes Core Web Vitals targets and asset budgets to keep the site fast for international visitors on desktop and mobile.

## Core Web Vitals Targets (Official p75 Field Thresholds)

Measured at the **75th percentile (p75)** of real-world visits (CrUX). Always distinguish lab tests (Lighthouse) from real-user field data.

| Metric                               | Good Threshold                             |
| ------------------------------------ | ------------------------------------------ |
| LCP (Largest Contentful Paint)       | ≤ `2.5s` (Needs Improvement: `2.5–4.0s`)   |
| INP (Interaction to Next Paint)      | ≤ `200ms` (Needs Improvement: `200–500ms`) |
| CLS (Cumulative Layout Shift)        | ≤ `0.1` (Needs Improvement: `0.1–0.25`)    |
| Lighthouse Performance (Desktop lab) | ≥ `90`                                     |
| Lighthouse SEO & Accessibility (lab) | ≥ `95`                                     |

## Asset & Bundle Rules

- **Images:** Convert legacy multi-MB PNGs before reuse; serve via `next/image` (AVIF/WebP enabled in `next.config.ts`). Target hero images well under `250 KB`.
- **Fonts:** Self-hosted via `next/font/google` (`Manrope` + `Inter`) with `display: "swap"`.
- **JavaScript:** Favor Server Components; avoid shipping large client libraries for static sections.
- **Third-party scripts:** Approve before adding. Never duplicate CDNs (unlike the legacy site which loaded Font Awesome 3x and jQuery 2x). Load chat/analytics lazily when enabled.
- **Data fetching:** Cache/ISR public content; paginate admin tables and API lists; index MongoDB queries.

Budgets will be measured during Phase 11 (Hardening) and prior to production launch.
