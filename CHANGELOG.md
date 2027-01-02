# Changelog

## Owner-managed projects, 2027-01-02

- Removed the bundled portfolio from public listings, detail routes and the sitemap. Only published records appear in `admin` and `active` modes.
- Hide empty project sections. Interactive examples remain available independently of the catalog. Contact behavior is unchanged.

## Owner project images, 2027-01-02

- Removed ClamAV setup for owner-only portfolio images. Sharp rebuilds a still WebP from validated pixels before signed storage. Input and output are capped at 2 MiB.
- Added tests for malformed images, authorization, revocation and the exact bytes sent to a simulated storage provider.

## Operations workspace release candidate, 2027-01-01

- Added persistence after explicit inquiry submission, notification retries, private notes and search.
- Added owner provisioning, mandatory second factor for passwords, device passkey support, revocable sessions and activity history.
- Added project management, signed image processing and published-only portfolio pages. The original portfolio remains public until CMS activation.
- Kept manual inquiry drafts in setup mode and added private import mode. Added Gmail notifications with a dedicated App Password and safeguards for unconfirmed SMTP attempts.

All notable changes to the DataVerse Technologies platform are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and uses semantic versioning once public releases begin.

## Optional mobile number, 2027-01-01

- Added an optional mobile number to the project inquiry form. Visitors can review it before opening their email app or WhatsApp.
- Fixed a decorative background that intercepted taps on the service inquiry button on mobile.

## CEO portrait, 2027-01-01

- Replaced the small CEO headshot on About with the full landscape photo. The message sits beside the photo on wider screens and below it on phones.

## Company About page, 2026-12-31

- Reworked About around company services, pricing, review, approval, and support. The only portrait and personal introduction appear in the CEO message. The previous founder URL redirects to it. Homepage and footer links now focus on the company.

## Homepage layout, 2026-12-31

- Removed the project and technology strip below the homepage hero. What we do now follows the hero directly. Featured projects and the full portfolio remain available.

## Synchronized theme colors, 2026-12-31

- Removed the abrupt text color change halfway through the 1000 ms theme switch. Headings, controls and backgrounds now dissolve together. Browsers without native view transitions animate the shared palette.

## Theme cross-dissolve, 2026-12-31

- The shared header now switches between charcoal and muted green with a 1000 ms cross-dissolve. The saved preference still applies before the first render. Reduced motion and forced colors skip the animation.
- Separated the two words in the brand link so its visible text matches its accessible name.

## Continuous Earth rotation, 2026-12-30

- Replaced the rocking globe with continuous eastward rotation at 1.53 degrees per second. The map resumes at its last longitude after scrolling away. The laptop and icons stay still.

## Homepage globe, 2026-12-30

- Added a slow turn to the homepage globe while the laptop stays in place. The globe shares the existing pause, visibility and reduced motion controls. Corrected the initial frame size when the scene loads or resizes.

## Business homepage, 2026-12-30

- Added site-wide charcoal and muted green themes and a keyboard-accessible switch. The preference is preserved across requests.

- Reworked the navigation, hero, services, six problems, project library, founder commitments, seven milestones, industries and guides. The standalone software demos and booking example remain available.
- Added Three.js routes over responsive artwork with a still fallback. Limited featured projects to four.
- Added per-request CSP nonces, strict draft validation, private access and media modules without live endpoints, and preview and production checks in GitHub Actions. Vercel repeats security checks before building.

- Replaced the embedded Services example with a link to `/interactive-demos`. The page shows web applications, AI automation, chatbot development and SaaS development through four local demos.
- Added Demos to the site navigation and sitemap. The project brief opens with the relevant division preselected. Portfolio retains the embedded booking example.

## 3D interactions (2026-12-30)

- Removed the rotation hint and playback toolbar from all models. Tap, click, Enter or Space now toggles motion on the artwork. Dragging and arrow keys still rotate it.
- Reduced the space around the mobile artwork.

## Midnight experience (2026-12-29)

- Reworked the 17 public routes and missing-page experience for the Midnight release. Preserved the six service URLs, sitemap, metadata, legacy assets and founder-led positioning.
- Added a generated GLB ribbon with two detail levels, three service models, shared Three.js rendering and local WebP posters.
- Connected the sample booking, preset assistant and workflow in a single lab. Kept the two interactive product demos separate from published work.
- Added the five-step timeline, keyboard navigation and a project brief with independent server validation. The visitor still chooses when and where to send a draft.
- Added build, privacy and negative request tests in `tests/experience.test.mjs`.

## Services overview release (2026-12-29)

- Linked the homepage Services menu to `/services` and retained the existing homepage section at `/#services`.
- Replaced the six cards with a linked directory and an interactive studio tour example. The sample assistant and reminder use the selected appointment only in memory.
- Kept the three division anchors and all six service detail URLs. Added build output tests for navigation, indexing and demo controls.

## Cinematic homepage release (2026-12-28)

- Approved the cinematic homepage for production at commit `4cac7a8`.
- Added an interactive WebGL sculpture, optional motion, project demonstrations, and a local project brief that opens an email or WhatsApp draft.
- Fixed low contrast in light preview containers by giving the dark homepage sections their own midnight backgrounds and foreground colors.
- Added the supplied DataVerse mark as a transparent browser favicon in four sizes.
- Kept the six service links, founder identity, and existing portfolio publication rules. No inquiry endpoint or third-party scripts were added.

## [Unreleased]

### Vercel deployment (2026-12-28)

- Select the Next.js framework and its `.next` build directory in `vercel.json`. The previous deployment expected a static `public` directory after compilation.
- Use Vercel's project production domain for canonical, social, sitemap and robots URLs when `NEXT_PUBLIC_SITE_URL` is unset.

### Phase 5 — Complete Public Company Website (Implemented Locally)

- Implemented `/about`, `/founder`, `/services`, 6 individual `/services/[serviceSlug]` pages, `/industries`, `/portfolio`, `/process`, `/insights`, `/contact`, `/privacy-policy`, and `/terms`.
- Added `src/lib/public-content.ts` (CMS-ready content layer with zero fabricated projects, articles, or credentials) and `src/lib/seo.ts` (`buildPageMetadata`).
- Added `PageHero` and `CaseStudyCard` reusable components; updated `SiteHeader`, `SiteFooter`, `ServicesSection`, `PortfolioPreviewSection`, and `src/app/sitemap.ts`.
- Verified all 17 public routes (`200`), 404 routes (`404`), unique metadata, single `<h1>`, and responsive layouts across `1440×900` and `390×844` in headless Chromium.

### Phase 4 — Design System & Public Website Shell (Completed & Approved)

- Added HTTP security headers (`CSP`, `HSTS`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) in `next.config.ts`.
- Expanded Tailwind CSS v4 tokens in `src/app/globals.css` with balanced light/dark surface tokens and `prefers-reduced-motion` support.
- Updated `src/app/layout.tsx`, `src/app/robots.ts`, `src/app/sitemap.ts`, and `src/lib/site-config.ts` so canonical URLs and sitemaps never hardcode `localhost`.
- Added UI primitives (`SectionHeading`, `Skeleton`, enhanced `Button` / `getButtonClassName`), `not-found.tsx`, and `(public)` layout (`BrandMark`, `SiteHeader`, `MobileNavigation`, `SiteFooter`).
- Implemented the 7-section DataVerse Technologies public homepage (`HeroSection`, `CompanyIntroSection`, `ServicesSection`, `IndustriesSection`, `ProcessSection`, `PortfolioPreviewSection`, `ContactCtaSection`) and retired the legacy rotating-image preloader.
- Completed browser QA across `1440×900`, `768×1024`, and `390×844`; fixed tablet header overflow (`md:` → `lg:` breakpoint) and added `scroll-mt-18` sticky-header offset to anchored sections.

### Phase 2 — Documentation & AI Governance (Completed Locally)

- Updated `AGENTS.md` to serve as the concise entry point referencing `AI_RULES.md`, `.agents/`, `docs/`, and `project-management/`.
- Added `AI_RULES.md` as the central AI operating constitution.
- Rewrote `README.md` to reflect the current Next.js 16 foundation and documentation structure.
- Added `CHANGELOG.md` and `CONTRIBUTING.md`.
- Added 12 specialized AI rule files in `.agents/rules/`, including mandatory meaningful naming standards (`02-code-quality-naming.md`).
- Added 8 AI skills in `.agents/skills/` and 5 workflows in `.agents/workflows/`.
- Added full project documentation suite in `docs/` (`00` through `28`).
- Added project tracking files in `project-management/`.
- Added GitHub PR and issue templates in `.github/`.

### Phase 1 — Repository Audit & Initial Foundation (Completed locally; pending commit)

- Audited the legacy static HTML/CSS/JS portfolio and assets.
- Non-destructively moved legacy static site files (`index.html`, `manifest.json`, `css/`, `js/`, `pages/`, `img/`) into `legacy/` to avoid colliding with Next.js App Router.
- Initialized Next.js `16.5.3` (App Router), React `19.3.1`, TypeScript `6.0.3` (strict mode), Tailwind CSS `4.3.5`, `lucide-react`, ESLint `9`, and Prettier `3`.
- Added `.env.example`, `.gitignore`, brand design tokens in `src/app/globals.css`, `Manrope`/`Inter` font loading in `src/app/layout.tsx`, baseline `robots.ts` and `sitemap.ts`, `src/lib/site-config.ts`, `src/lib/utils.ts`, `Container`, and `Button`.
- Verified `typecheck`, `lint`, `format:check`, `build`, and dev server smoke test.
