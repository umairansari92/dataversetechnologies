# 24 — Architecture & Decisions Log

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

## Midnight implementation approved for production on 2026-12-29

The existing Next.js application remains the deployment unit. Use Three.js 0.188.0 with matching development types for GLB loading, procedural meshes and one shared renderer. CSS, IntersectionObserver and requestAnimationFrame cover the motion requirements without a second runtime. Run `node scripts/sculpture.mjs` to reproduce the two ribbon assets. The posters come from the initial rendered scene frames.

The draft validation handler uses the shared strict TypeScript field checks. No database, email account, model provider, secret or third-party script was introduced. Any future lead submission needs separate approval and integration.

## 2. Recommended Decisions (Not Yet Finalized)

| ID      | Recommendation                                                        | Rationale / Trigger to Revisit                                       |
| ------- | --------------------------------------------------------------------- | -------------------------------------------------------------------- |
| ADR-102 | **MongoDB Atlas** as database + **Cloudinary** for media              | Fits dynamic CMS/portfolio/CRM requirements with serverless hosting. |
| ADR-103 | **Zod** for runtime validation                                        | Strong TypeScript inference and consistent API/form validation.      |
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
