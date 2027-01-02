# 24 — Architecture & Decisions Log

## ADR-012. Publish portfolio records independently of inquiry storage, 2027-01-02

The owner will add projects individually. This supersedes the static catalog and private import behavior in ADR-010. Both configured `admin` and `active` deployments serve only published, dated, non-deleted database projects. Drafts and archives stay private. The homepage additionally requires a featured flag, with a four-project maximum. Setup has no portfolio records. Empty lists omit the section and keep working software demonstrations available.

This change performs no import or database writes. It leaves direct inquiry storage restricted to `active`. Review any existing published records before deploying in `admin` mode.

## ADR-011. Reconstruct owner portfolio images, 2027-01-02

At the owner's request, replace the external scanner in ADR-009 only for `POST /api/admin/projects/[id]/images`. No public or document uploads are authorized. Keep originals in bounded request memory. Reject format mismatches, invalid containers, animations and excessive dimensions. Use Sharp to decode to raw pixels and encode a new static WebP. Check the result before signed, authenticated storage. See [upload policy](12-security-policy.md) and [limits](34-operations.md).

This reduces exposure to embedded content and avoids a separate scanning service. There is no malware verdict. Decoder vulnerabilities and harmful visual content remain possible. Keep codecs patched, use only owner-reviewed material and disable uploads if a codec is unsafe. The general scanning and quarantine requirements continue to apply to all other uploads.

## ADR-010. Separate setup from activation, 2027-01-01

The owner will configure providers directly. Default to the original public portfolio and manual contact. A private import mode keeps public traffic separate from the new database until explicit activation. Gmail SMTP uses a dedicated App Password as an alternative to Resend. Both send only to the configured recipient. Hold unconfirmed SMTP attempts for review to avoid duplicates. See the [setup guide](34-operations.md).

## ADR-009. Owner operations, 2027-01-01

The Phase 2 directive authorizes the existing Next.js backend, MongoDB replica-set transactions, Zod, opaque sessions, Resend and Cloudinary. This supersedes the draft-only scope for local implementation. The browser sends bounded image bytes to a server-side scanner before the Cloudinary SDK signs the cleaned output. The project policy requires the scan before storage. No browser signature endpoint or unsigned preset is available. A separate provider account and launch approval are still required. See [operations](34-operations.md).

## Purpose

Tracks **confirmed**, **recommended**, **pending**, and **rejected** decisions so nothing is assumed or silently changed.

## 1. Confirmed Decisions

| ID      | Decision                                                                                   | Rationale                                                                                                                                                                                                                                                                                                                                 |
| ------- | ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ADR-001 | Use Next.js App Router + TypeScript (strict) + Tailwind CSS v4                             | Approved frontend foundation; installed and verified in Phase 1 (`next 16.5.3`, `react 19.3.1`, `ts 6.0.3`, `tailwindcss 4.3.5`).                                                                                                                                                                                                         |
| ADR-002 | Brand identity & design tokens                                                             | Midnight `#0B1220`, Navy `#14233D`, Primary Blue `#2563EB`, Sky Blue `#38BDF8`, White `#F8FAFC`, Slate `#94A3B8`; `Manrope` + `Inter`.                                                                                                                                                                                                    |
| ADR-003 | Service structure = 3 divisions / 6 core services                                          | Web Development, AI Solutions, Business Automation. No standalone Data Analytics or native mobile apps as core services.                                                                                                                                                                                                                  |
| ADR-004 | Preserve `legacy/` non-destructively                                                       | Moved out of root `pages/` to unblock Next.js build while keeping all original files intact.                                                                                                                                                                                                                                              |
| ADR-005 | **Single Next.js App Router Full-Stack Application** _(promoted from ADR-101, 2026-12-27)_ | Public site, private admin dashboard, API Route Handlers (`route.ts`), auth, authz, validation, and server-side business logic live in one repo/deployment with strict folder & server/client module boundaries. Do **not** introduce Express.js or a separate backend without documented architectural justification and owner approval. |

## ADR-008. Two display preferences (2026-12-30)

Use a first-party theme cookie rather than a blocking script. The root layout only emits `sage` or `charcoal` after reading this preference. Never use it for access control.

## ADR-007. Public homepage revision approved for release

Use per-request rendering for nonce-bearing HTML. Do not reuse its HTML via shared caches. Local images, fonts, scripts and public metadata files retain their static delivery. This trades static page caching for a script policy without inline script exceptions in production. Keep the existing Three.js renderer and one shared context. Use Zod and Sharp already present in the lockfile as direct dependencies. Keep the three layers in one application under ADR-005. No new database driver or login surface is authorized by this change.

## Interactive Demos pending review on 2026-12-30

Keep the three service divisions and six existing service URLs. Organize the standalone examples by four software capabilities on `/interactive-demos`. Use illustrative sales and pricing data, preset answers and a simulated routing workflow. No live model, payment provider or persistent storage is connected. Home and Portfolio retain their existing examples.

## Midnight implementation approved for production on 2026-12-29

The existing Next.js application remains the deployment unit. Use Three.js 0.188.0 with matching development types for GLB loading, procedural meshes and one shared renderer. CSS, IntersectionObserver and requestAnimationFrame cover the motion requirements without a second runtime. Run `node scripts/sculpture.mjs` to reproduce the two ribbon assets. The posters come from the initial rendered scene frames.

The draft validation handler uses the shared strict TypeScript field checks. No database, email account, model provider, secret or third-party script was introduced. Any future lead submission needs separate approval and integration.

## 2. Recommended Decisions (Not Yet Finalized)

| ID      | Recommendation                                                        | Rationale / Trigger to Revisit                                       |
| ------- | --------------------------------------------------------------------- | -------------------------------------------------------------------- |
| ADR-102 | **MongoDB Atlas** as database + **Cloudinary** for media              | Fits dynamic CMS/portfolio/CRM requirements with serverless hosting. |
| ADR-103 | **Zod** for runtime validation (implemented for drafts)               | Strong TypeScript inference and consistent API/form validation.      |
| ADR-104 | **Database-backed opaque HTTP-only cookie sessions** over default JWT | Instant server-side revocation for private admin security.           |

## 3. Pending Decisions (Require Owner Approval)

| ID      | Open Question                                                                                                          | Needed Before     |
| ------- | ---------------------------------------------------------------------------------------------------------------------- | ----------------- |
| PEN-001 | Final production domain (`dataversetechnologies.vercel.app` vs. custom domain)                                         | Phase 4 / 11 / 12 |
| PEN-002 | How long to keep `legacy/` and when to remove it                                                                       | Phase 5 / 12      |
| PEN-003 | Which existing projects to curate and publish (verify _CVify Pro_, _Edu Liaquatabad_, _LifeSync Hub_, _Nikhaar_, etc.) | Phase 5           |
| PEN-004 | Which legacy third-party integrations to keep (GA4 `G-0K5EEQB813`, Tawk.to, HubSpot)                                   | Phase 4 / 6       |
| PEN-005 | Official public business contact details (email, phone/WhatsApp, social links)                                         | Phase 4 / 6       |
| PEN-006 | URL slugs: `/insights` vs. `/blog`, `/portfolio` vs. `/projects`, and email notification provider                      | Phase 5 / 6       |

## 4. Rejected Alternatives

| Alternative                                          | Reason Rejected                                                                           |
| ---------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Redesigning old static HTML/CSS/jQuery site in place | Does not support dynamic CMS, private admin, strict typing, or scalable SEO architecture. |
| Loading Font Awesome 3x / jQuery via CDN             | Severe redundancy and performance drag; replaced by `lucide-react` and React.             |
