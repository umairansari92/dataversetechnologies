# 27 — Known Issues

## Purpose
Tracks active technical issues, deprecations, and cleanup items discovered during audits.

| ID | Issue | Severity | Status | Notes |
|---|---|---|---|---|
| KI-01 | `npm install` emitted an upstream deprecation warning for `eslint@9.39.5` (pulled in by `eslint-config-next@16.5.3`) | Low | Open (monitor) | Non-blocking; `npm run lint` passes. Upgrade when `eslint-config-next` updates to ESLint 10. |
| KI-02 | `legacy/img/` contains several large unoptimized PNGs (1.5–4.5 MB each) | Medium | Open (Phase 5) | Do not copy raw PNGs directly into `public/`; optimize/convert before reuse. |
| KI-03 | `legacy/pages/contact.html` contains personal email and street address | Medium | Open (PEN-005) | Confirm official public business contact details before building public contact/footer pages. |
| KI-04 | Phase 1 foundation changes and `legacy/` move are currently uncommitted in the working tree | Low | Open | Commit Phase 1 and Phase 2 changes cleanly with explicit staging (see Git guidance). |
| KI-05 | `src/app/sitemap.ts` and `robots.ts` fall back to `http://localhost:3000` when `NEXT_PUBLIC_SITE_URL` is unset | Low | Open (PEN-001) | Set real production URL in Vercel environment variables prior to launch. |
| KI-06 | `next.config.ts` does not yet set HTTP security response headers (`CSP`, `HSTS`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, frame protection) | Medium | Missing control (Phase 3/4) | `poweredByHeader: false` is already set; add full header policy before public launch. |
| KI-07 | No server-only runtime environment-variable validation module (`src/server/env.ts`) exists yet | Low | Missing control (Phase 7) | Add fail-fast schema validation when backend/DB vars are introduced. |
| KI-08 | No Next.js `proxy.ts` or server-side auth boundary exists yet | Informational | Future requirement (Phase 8) | Expected — `/admin/**` and `/api/admin/**` are not built yet. |
