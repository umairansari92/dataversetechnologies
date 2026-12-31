# 05 — Implementation Plan

## Purpose

Breaks the roadmap into concrete deliverables, verification gates, and sequencing rules.

## Phase-by-Phase Execution Plan

- **Phase 3 — Architecture Review & Approval:** Confirm all pending decisions in [24-decisions-log.md](./24-decisions-log.md) (backend choice, domain, `legacy/` retention, portfolio curation, third-party embeds, public contact details). Approve final DB schema and API contracts.
- **Phase 4 — Design System & Public Shell:** Build reusable UI primitives, header/navigation, footer, section rhythm (dark hero / light content), responsive layout, and approved homepage.
- **Phase 5 — Public Services, Portfolio & Case Studies:** Implement `/services`, 6 `/services/[slug]` pages, `/industries`, `/process`, `/about` (including the CEO message), `/projects`, and `/projects/[slug]` using verified project data.
- **Phase 6 — Contact & Quote Flows:** Implement validated `/contact` and `/quote` forms with server-side validation, spam protection, rate limiting, and email notification (once provider approved).
- **Phase 7 — Database & Backend Foundation:** Install MongoDB driver/ODM and Zod (approved in Phase 3), add server-only env validation, cached DB connector, and core repository/service layers under `src/server/`.
- **Phase 8 — Admin Auth & RBAC:** Implement login/logout, password hashing, HTTP-only cookie sessions, login rate limiting, CSRF protection, and server-side authorization guards for `/admin/**` and `/api/admin/**`.
- **Phase 9 — Admin Dashboard & CMS:** Build protected admin shell, project manager + case-study editor, draft/publish/archive/reorder workflow, preview mode, services/industries/blog/testimonials editors, media library (Cloudinary), settings, and audit logs.
- **Phase 10 — CRM & Inquiry Management:** Build inquiry list/detail views, pipeline status transitions (`New → Contacted → Discovery → Proposal Sent → Won / Lost`), internal notes, follow-up dates, and retention controls.
- **Phase 11 — Hardening:** Full SEO audit, JSON-LD, dynamic sitemap, WCAG 2.1 AA review, Core Web Vitals optimization, and security review against OWASP risks.
- **Phase 12 — Release:** Automated test verification, Vercel environment setup, backup verification, preview deployment checks, production launch, and Search Console submission.

## Verification Gate Rule

Every phase ends with: `npm run typecheck`, `npm run lint`, `npm run format:check`, `npm run build`, relevant tests, documentation sync, and owner review before starting the next phase.
