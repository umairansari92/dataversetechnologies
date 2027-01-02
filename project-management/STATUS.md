# Project Status — DataVerse Technologies

## Owner-managed portfolio, 2027-01-02

The owner can publish projects one at a time in `admin` mode without turning on direct inquiry storage. The homepage hides featured work until a project qualifies. Our Work keeps interactive demos available. No database migration or import is required for this change. See [ADR-012](../docs/24-decisions-log.md).

## Owner image processing, 2027-01-02

The setup deployment uses [Sharp reconstruction](../docs/24-decisions-log.md) for owner project images. No separate scanner credentials are needed. Verify signed delivery and deletion with a dedicated Cloudinary environment before enabling real uploads.

## Phase 2 release candidate, 2027-01-01

The owner requested deployment. The working branch includes a MongoDB-backed inbox and notification outbox, private owner authentication, audit history, settings, media processing and portfolio publishing. See [setup and release checks](../docs/34-operations.md). The owner requested a setup deployment without credentials. Private authentication, direct intake and Gmail or Resend notifications stay disabled by default. The current four projects and manual email and WhatsApp drafts remain public. Provider credentials, staging checks, real project links and retention approval remain outstanding.

**Contact form approved for production, 2027-01-01**

The shared project brief accepts an optional mobile number. The browser and server check its format. The number appears in the manual email or WhatsApp draft only when provided. The server does not store it.

**About portrait approved for production, 2027-01-01**

The owner approved the wider CEO photo and responsive message layout on `feat/about-portrait`. The original photo keeps its full frame in both themes.

**Company About page approved for production, 2026-12-31**

The owner approved the company About page on `feat/founder-about`. It describes DataVerse services and what clients can expect from an estimate through handover. The founder’s photo and introduction appear once in the CEO message. The former profile redirects there.

**Homepage layout approved for production, 2026-12-31**

The owner approved removing the project and technology strip between the hero and What we do. The homepage retains the separate Featured projects section.

**Synchronized theme colors approved for production, 2026-12-31**

The owner approved the right-hand preview on `fix/sync-theme-dissolve`. The page, controls and text now share a single 1000 ms cross-dissolve. This supersedes the midpoint switch in the earlier release.

**Theme cross-dissolve approved for production, 2026-12-31**

The owner approved version B with a 1000 ms cross-dissolve for the shared header. The circular reveal remains inactive. No changes to the globe, forms, cookies or hosting configuration are required.

**Continuous Earth rotation approved for production, 2026-12-30**

The homepage globe now turns eastward at a steady 1.53 degrees per second in both themes and resumes at the same longitude after scrolling. The laptop and icons stay fixed. The existing pause control, reduced motion setting and still image fallback remain available.

**Public website approved for release, 2026-12-30**

The owner authorized the homepage, interactive demos, four project profiles, five guides, draft BFF and charcoal and muted green palettes for production. Confirm deployment separately using the Vercel status for the release commit.

Durable sessions, MongoDB access, upload scanning and object storage require setup before enabling private operations. The session and media modules have test adapters only. There is no public admin or upload API, lead database or automatic message delivery. Confirm PEN-005 contact details before release. The school project uses a text cover pending an approved screenshot. No testimonials are published.

## Interactive Demos preview (2026-12-30)

The local branch `feat/interactive-demos` removes the Services lab and links to a sales dashboard, inquiry automation, chatbot and subscription manager. The four software examples are awaiting owner review. Production is unchanged.

## 3D interactions approved for production (2026-12-30)

The 3D models now handle playback directly. The separate controls and extra mobile spacing have been removed.

## Midnight release (2026-12-29)

The owner approved `feat/midnight-experience` for production. It implements the public site, four 3D compositions, a five-step process and browser demos. The only new HTTP operation checks a draft. There is no lead storage, delivery provider, calendar connection or live AI service. The existing email and phone remain provisional. PEN-003 and PEN-005 are open.

## Services release

The owner approved the [Services overview](../docs/14-ui-ux-guidelines.md#services-overview) at `572c339` for production on 2026-12-29. The demo uses fixed choices. No booking, AI provider, calendar, messaging or file upload is connected. The six detail pages are unchanged.

## Homepage release

The owner approved the [cinematic homepage](../docs/14-ui-ux-guidelines.md#cinematic-homepage) at `4cac7a8` for production on 2026-12-28. Further design changes are deferred. PEN-003 and PEN-005 remain open.

## Phase Summary

| Phase                                           | Status                                   | Notes                                                                                                                  |
| ----------------------------------------------- | ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Phase 1 — Repository Audit & Initial Foundation | Completed                                | Next.js 16.5.3, React 19.3.1, TS 6.0.3, Tailwind v4, ESLint, Prettier, `legacy/` preserved                             |
| Phase 2 — Documentation & AI Governance         | Completed                                | Root governance, `.agents/`, `docs/00`–`33`, `project-management/`, `.github/`                                         |
| Phase 3 — Architecture Review & Approval        | Partial (`ADR-005`, `ADR-006` confirmed) | Single Next.js full-stack app & public route slugs confirmed; `PEN-001`–`006` & `ADR-102`–`104` pending                |
| Phase 4 — Design System & Public Website Shell  | Completed & Approved                     | Brand tokens, `SiteHeader`, `MobileNavigation`, `SiteFooter`, earlier homepage, `not-found.tsx`, HTTP security headers |
| Phase 5 public website                          | Approved for deployment                  | 26 canonical pages, including four project profiles, five guides and the standalone demos                              |
| Phase 6 inquiries                               | Draft review only                        | The browser prepares a manual email or WhatsApp handoff after server validation                                        |
| Later private phases                            | Pending setup                            | Test adapters cover access and file policies. No live login, database, CMS, upload service or CRM is connected         |

## Implemented

- Public website across **27 public routes**. The project, sector and guide catalogs live in `src/lib`.
- Centralized CMS-ready content layer in `src/lib/public-content.ts` & `src/lib/site-config.ts`
- Per-page SEO metadata builder (`src/lib/seo.ts`), dynamic `sitemap.ts`, `robots.ts`
- Reusable components: `PageHero`, `CaseStudyCard`, `SiteHeader`, `MobileNavigation`, `SiteFooter`, `SectionHeading`, `Button`, `Container`, `Skeleton`
- HTTP security headers in `next.config.ts`
- Vercel Next.js deployment preset in `vercel.json`. The production hostname is the default site URL when `NEXT_PUBLIC_SITE_URL` is unset on Vercel.

## Not Yet Implemented

- Interactive Contact / Get a Quote form submission & `/api/inquiries` Route Handler (Phase 6)
- MongoDB Atlas connection and restricted persistence adapters
- Live authentication, database-backed permissions, CMS dashboard, media library, CRM and persistent audit logs
- Client-approved case studies, published outcomes, testimonials and the school project screenshot
- Legal/business sign-off on `/privacy-policy`, `/terms`, and provisional contact details (`PEN-005`)

## Verification and release

The local production build and a clean installation passed the release command. The local Chromium sweep covered 27 URLs at 11 widths from 320 to 1920 pixels, canonical URLs, same-site links and fragments, image decoding and overflow. Keyboard, manual draft review, the four demo flows and the WebGL fallback have separate browser checks. No real message was sent. Local timing is not field performance.

The current React, JSX accessibility and import plugins declare support through ESLint 9. The clean install warns that this major is out of support. Recheck their peer ranges together before upgrading. Do not force peer dependencies.

Review this local revision and confirm outstanding business and storage decisions in [BLOCKERS.md](./BLOCKERS.md) before enabling persistence.
