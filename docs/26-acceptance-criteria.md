# 26 — Acceptance Criteria

## Purpose

Defines clear "Done" criteria for each major milestone so progress is verified objectively.

## Phase 2 — Documentation & AI Governance (Current)

- [ ] Root docs created/updated (`AGENTS.md`, `AI_RULES.md`, `README.md`, `CHANGELOG.md`, `CONTRIBUTING.md`).
- [ ] `.agents/rules/` (12 files), `.agents/skills/` (8 files), `.agents/workflows/` (5 files) present with valid frontmatter.
- [ ] `docs/00`–`28` created with DataVerse-specific content and accurate status markers.
- [ ] `project-management/` (5 files) and `.github/` templates (3 files) created.
- [ ] Zero secrets added; zero unapproved implementation code added; `legacy/` untouched.

## Public Website (Phases 4–6)

- [ ] All approved public routes render cleanly on mobile, tablet, and desktop.
- [ ] Design tokens (`Manrope`, `Inter`, brand palette) applied consistently with restrained aesthetic.
- [ ] Zero fake testimonials, logos, or invented statistics.
- [ ] Every public page has unique metadata, single `<h1>`, semantic landmarks, and valid `alt` text.
- [ ] Contact & Quote forms validate client- and server-side with rate limiting and clear confirmation/error states.

## Database, Auth & Admin CMS/CRM (Phases 7–10)

- [ ] Unauthenticated requests to `/admin/**` and `/api/admin/**` are denied server-side (`401` / redirect).
- [ ] Draft and archived projects never appear on public pages, APIs, or sitemap.
- [ ] Admin can create, edit, preview, publish, unpublish, archive, and reorder projects with activity logs recorded.
- [ ] Inquiry pipeline supports `New → Contacted → Discovery → Proposal Sent → Won / Lost`, notes, and follow-up dates.

## Mandatory Security Release Gate (Before Production)

- [ ] Applicable **OWASP ASVS 5.0.0 L2** controls reviewed (and **L3** evaluated for high-risk admin/auth/recovery/sensitive data).
- [ ] Threat model ([30-threat-model.md](./30-threat-model.md)) updated for all new attack surfaces.
- [ ] Frontend **and** independent backend validation tested (including boundary, malformed, and mass-assignment tests).
- [ ] Authentication, session rotation/revocation, and server-side authorization tests passed (`401`/`403`/IDOR/privilege escalation).
- [ ] Verify fail-closed inspection, malware scanning and quarantine for general uploads. For the owner image exception in ADR-011 verify access, bounded decoding, WebP reconstruction and private storage in staging.
- [ ] `npm audit` reviewed, secret scan passed, static analysis reviewed, and dynamic security testing (WSTG v4.2) completed where applicable.
- [ ] Zero unresolved Critical or High findings without explicit documented owner risk acceptance.
- [ ] Security regression tests passed; logs, alerts, backup restore test, and incident response readiness confirmed.

## Mandatory SEO Release Gate (Before Public Launch)

- [ ] Unique metadata, canonical URLs, Open Graph tags, and single `<h1>` verified on all indexable public routes.
- [ ] Server-rendered/SSG crawlable HTML confirmed (JavaScript SEO).
- [ ] Dynamic XML sitemap and `robots.txt` verified; zero accidental `noindex` on public pages; `/admin/**` protected by auth + `noindex, nofollow`.
- [ ] Schema.org structured data validated where used (no fake ratings/reviews/awards/addresses).
- [ ] HTTP status codes (`200`/`301`/`404`/`410`) and redirects verified.
- [ ] Mobile rendering, **WCAG 2.2 AA** checks, Core Web Vitals test plan (`LCP ≤ 2.5s`, `INP ≤ 200ms`, `CLS ≤ 0.1` p75), and Search Console readiness confirmed.

## Release Readiness (Phases 11–12)

- [ ] `typecheck`, `lint`, `format:check`, `build`, `npm audit`, and configured automated tests pass.
- [ ] Production env vars, backups (with verified restore test), and rollback path confirmed.
