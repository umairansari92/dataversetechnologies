# Project TODO

Only genuine, pending tasks are listed here. Planned features are **not** marked complete.

## Immediate (Before Phase 3)

- [ ] Review and approve Phase 2 documentation and `AI_RULES.md`.
- [ ] Commit Phase 1 foundation changes and Phase 2 documentation cleanly.
- [ ] Resolve pending decisions (`PEN-001` through `PEN-006`) in [../docs/24-decisions-log.md](../docs/24-decisions-log.md).

## Upcoming Phases

- [ ] **Phase 3:** Confirm remaining decisions (`PEN-001`–`PEN-006`, `ADR-102`–`ADR-104`), final DB schema, and API contracts. _(`ADR-005` single Next.js full-stack architecture confirmed.)_
- [x] **Phase 4:** Implemented design tokens, `SiteHeader`/`MobileNavigation`/`SiteFooter`, 7 homepage sections, `not-found.tsx`, and HTTP security headers in `next.config.ts`.
- [x] **Phase 4 QA:** Verified desktop (`1440×900`), tablet (`768×1024`), and mobile (`390×844`) in headless Chromium; fixed tablet header overflow (`md:` → `lg:`) and added `scroll-mt-18` to anchored sections.
- [x] **Phase 5:** Implemented all public pages (`/about`, `/founder`, `/services`, 6 `/services/[serviceSlug]` pages, `/industries`, `/portfolio`, `/process`, `/insights`, `/contact`, `/privacy-policy`, `/terms`), updated header/footer/`sitemap.ts`, and verified in headless Chromium.
- [ ] **Phase 5 Follow-up:** Curate verified projects (`PEN-003`), verify official contact details (`PEN-005`), and review draft legal pages (`/privacy-policy`, `/terms`).
- [ ] **Phase 6:** Build validated Contact and Get a Quote flows with spam protection and rate limiting (once backend/email provider `PEN-006` is confirmed).
- [ ] **Phase 7:** Set up MongoDB Atlas, Zod, and server-side services under `src/server/`.
- [ ] **Phase 8:** Implement secure HTTP-only cookie sessions, RBAC, login rate limiting, and audit logs.
- [ ] **Phase 9:** Build private admin dashboard, portfolio CMS, case study editor, blog, media library, settings.
- [ ] **Phase 10:** Build CRM inquiry pipeline (`New → Contacted → Discovery → Proposal Sent → Won / Lost`).
- [ ] **Phase 11:** Complete SEO, WCAG 2.1 AA, Core Web Vitals, and security hardening.
- [ ] **Phase 12:** Final testing, Vercel production deployment, backups, and Search Console setup.
