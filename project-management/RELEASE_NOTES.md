# Release Notes

## Database portfolio (2027-01-02)

Confirm current published records are intended for public display in `admin` mode. Verify the homepage, Our Work, detail pages and sitemap against those records. Empty catalogs should have working demo links and no empty grids. Confirm contact stays manual in `admin`. No data migration or configuration change. An application rollback to `ff9492f` restores the previous static fallback and leaves database records intact.

## Owner project uploads (2027-01-02)

Keep the current activation mode. No database changes. Confirm the public portfolio and admin access boundary. In isolated staging, check authorized upload of a still image, WebP delivery without metadata, rejection of a corrupt file and deletion. Check the [size limit](../docs/34-operations.md) before activation. To roll back, restore `7d13525` and leave uploads disabled unless the previous private scanner is configured.

## Operations workspace release candidate (2027-01-01)

The owner requested a setup deployment without credentials. Verify the four public projects, manual draft review and inactive sign-in. The owner will add the settings directly. Keep data collection and the CMS disabled until [the target checks](../docs/34-operations.md) pass. Confirm isolated staging storage, backup and recovery, an active owner and provider tests. Verify the existing public portfolio links against the approved published records before switching traffic. Test a submission, an owner sign-in, a publication and an unpublish on staging. Smoke check public routes and private access after promotion. Roll back the application to `f3dbbdb` if needed and retain the database and pending notifications for reconciliation.

## Optional mobile number (2027-01-01)

The owner approved the updated project brief on `feat/optional-mobile`. Check the Contact page, Get a Quote and service dialogs with and without a number. Verify mobile tap targets and the reviewed email and WhatsApp text without sending a message. Older requests without `mobileNumber` remain valid. No new dependency, configuration or database changes are required. The rollback target is `a7030f2`.

## CEO portrait (2027-01-01)

Verify the new 1536 by 1280 WebP on `/about#ceo-message` in both themes. Check that the full photo appears once with the message beside it on desktop and below it on phones. No changes to dependencies, configuration, APIs or stored data are required. The previous production deployment at `ebbabb4` is the rollback target.

## Company About page (2026-12-31)

Check the company introduction, single CEO portrait and note, project terms, industries and contact links on `/about`. Verify both themes on mobile and desktop, the homepage company link, the permanent redirect from `/founder` to `/about#ceo-message`, and the removal of the former URL from the sitemap. This release requires no changes to dependencies, environment variables, APIs or stored data. The previous production deployment at `82316ea` is the rollback target.

## Homepage layout (2026-12-31)

The hero now leads straight to What we do. Check both themes on mobile and desktop and confirm CVifyPro and Edu Liaquatabad remain in Featured projects. This change has no dependency, data, API or configuration changes. The previous deployment at `7355f60` is the rollback target.

## Synchronized theme colors (2026-12-31)

The owner approved the synchronized version of the 1000 ms dissolve. Check the heading, controls and background immediately before and after 500 ms in both directions. Confirm the fallback interpolates the color tokens, the switch remains keyboard accessible and reduced motion still skips the animation. No dependency, environment, data or API changes are required. The previous deployment at `ed7e7d6` is the rollback target.

## Theme cross-dissolve (2026-12-31)

The owner approved the 1000 ms transition on `feat/theme-reveal`. Verify both directions on desktop and mobile, keyboard input, reduced motion, saved theme on reload and uninterrupted navigation. Browsers without view transitions use a fading tint. This release requires no new dependencies, environment variables, migrations or data changes. The previous production deployment at `128ab39` is the rollback target.

## Continuous Earth rotation (2026-12-30)

The owner approved `fix/continuous-earth-rotation`. The globe rotates eastward around a fixed axis using a local map. Check the map, pause and resume, both themes and the still fallback. The automated test checks the direction and speed over two full turns. No dependency, environment, API or database changes are required. The previous production deployment at `a7298b5` is the rollback target.

## Homepage globe (2026-12-30)

The owner approved the preview on `feat/gentle-globe-motion`. The globe follows a 22 second cycle using the existing Three.js renderer and responsive artwork. The first frame now uses the measured canvas size. Check motion, tap to pause and resume, both themes and the still fallback after deployment. No dependencies, environment variables, database or API changes are required. The previous deployment of `73c50bd` remains the rollback target.

## Company homepage and two themes (2026-12-30)

Approved for production. The public release includes the new homepage, software demos, four project profiles, five guides and a site-wide theme switch. Charcoal is the default. The dark and light palettes swap the foreground and background pair. The header switch stores a single non-sensitive display preference.

Require both GitHub release checks and a successful Vercel preview before promoting the tested tree. Vercel also runs source checks and the dependency audit before building. A per-request nonce protects page scripts. There are no new hosting secrets, live uploads, database migrations or changes to inquiry delivery. Use the previous Vercel deployment of `1b77ef5` for rollback. Check startup in both colors, quote review, links, the sitemap and robots after promotion.

## 3D interactions (2026-12-30)

The owner approved the changes on `fix/quiet-3d` for production. The models respond directly to taps, clicks and keyboard input. The rotation instructions and playback toolbar are gone, and the mobile service sections use less space.

No dependency, configuration, API or database changes are required. The previous production deployment at `d52e689` is the rollback target.

## Midnight experience (2026-12-29)

Approved for production from `feat/midnight-experience`. The release includes all 17 public pages, four interactive 3D scenes, a five-step process and the studio lab. Three.js and its matching development types are pinned to 0.188.0. Devices without WebGL display the local artwork.

The new `POST /api/drafts/validate` checks an inquiry without storing or sending it. The visitor reviews and sends the draft in an external app. Studio booking, assistant and reminder examples remain simulations. No new environment variables, database changes or provider credentials are required. The previous production deployment at `c8c747a` is the rollback target.

## Services overview (2026-12-29)

The owner approved `572c339` for production. The homepage Services menu opens `/services`. Visitors can explore all six services and try a simulated studio booking, assistant and reminder. All choices stay in memory and reset on reload. No actual appointment or message is created.

No new environment variables, packages, APIs or migrations are required. The previous production deployment at `6641fcd` is the rollback target.

## Cinematic homepage (2026-12-28)

The owner approved the homepage at `4cac7a8` for production. It includes the dark sections, responsive 3D animation, interactive project demos and DataVerse favicon. Further design refinements are deferred.

The project brief opens a draft in the visitor's selected app. The site does not store inquiries. No new environment variables, dependencies or migrations are required. The rollback target is the previous production deployment at `2b08254`.

## Phase 5 deployment configuration (2026-12-28)

The Vercel build for `0965928` finished compilation and then failed while looking for a static `public` directory. The repository now selects the Next.js framework and `.next` output. Vercel supplies the canonical production hostname unless an explicit site URL is configured.

For each release, check the deployment status, the homepage, a service detail page, contact, robots and the sitemap. The previous production deployment remains the rollback target. No data migration is required.

## Pre-Release Milestones

### Phase 5 — Complete Public Website (Implemented)

- Implemented 16 new public routes: `/about`, `/founder`, `/services`, 6 individual `/services/[serviceSlug]` pages, `/industries`, `/portfolio`, `/process`, `/insights`, `/contact`, `/privacy-policy`, and `/terms`.
- Added centralized CMS-ready content structures (`src/lib/public-content.ts`) and consistent SEO metadata builder (`src/lib/seo.ts`).
- Updated `SiteHeader`, `SiteFooter`, homepage cross-links, and `src/app/sitemap.ts` to cover all 17 public routes.
- Verified all 17 routes (`200`), 404 routes (`404`), `0` console/network errors, and zero desktop/mobile overflow in headless Chromium.

### Phase 4 — Design System & Public Homepage (Completed & Approved)

- Implemented full brand & neutral design token system (`src/app/globals.css`) with `prefers-reduced-motion` support.
- Retired the legacy blocking rotating-image loader (`#custom-loader`); added lightweight `Skeleton` primitive.
- Built `SiteHeader`, `MobileNavigation`, `BrandMark`, `SiteFooter`, `SectionHeading`, `not-found.tsx`, and 7 homepage sections covering positioning, 3 divisions, 6 core services, industries, process, verified-only work preview, and contact CTA.
- Added baseline HTTP security headers in `next.config.ts` and updated `robots.ts` / `sitemap.ts` / `layout.tsx` to avoid hardcoding `localhost` in canonical URLs.

### Phase 2 — Documentation & AI Governance (Pending Commit)

- Established full engineering governance (`AGENTS.md`, `AI_RULES.md`, 12 `.agents/rules/`, 8 `.agents/skills/`, 5 `.agents/workflows/`).
- Documented product requirements, architecture, schema design, API contracts, security, SEO, design system, and roadmap in `docs/00`–`28`.
- Added project tracking (`project-management/`) and GitHub PR/issue templates (`.github/`).

### Phase 1 — Initial Foundation (Completed Locally, Pending Commit)

- Initialized Next.js 16.5.3 (App Router), React 19.3.1, TypeScript 6.0.3, Tailwind CSS 4.3.5, ESLint 9, and Prettier 3.
- Preserved original static portfolio safely inside `legacy/`.
