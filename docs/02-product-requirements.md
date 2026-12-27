# 02 — Product Requirements

## Purpose

Translates business requirements into concrete product modules for the public website (Part A) and private admin platform (Part B).

## Part A — Public Website Requirements

- Clear navigation linking Services, Industries, Portfolio, Process, About, Insights, Contact, and Get a Quote.
- Homepage communicating positioning, three divisions, six services, selected published projects, industries, differentiators, process, founder introduction, FAQ, and conversion CTAs.
- Dedicated pages for each of the six core services framed around problem → approach → outcomes.
- Dynamic portfolio listing **only published projects**, with category/industry filtering and SEO-friendly individual case-study pages.
- Structured Contact and Get a Quote flows capturing validated lead details.
- Legal pages (Privacy Policy and Terms & Conditions) — real approved copy required before launch.

## Part B — Private Admin Platform Requirements

- Private login protected by secure HTTP-only cookie sessions and server-side RBAC.
- Dashboard overview summarizing published content, drafts, and inquiry pipeline status.
- Full CRUD + lifecycle management (`draft` → `published` → `archived`) for Portfolio Projects, Case Studies, Services, Industries, Testimonials, and Blog/Insights.
- Media library for validated uploads and asset organization (Cloudinary proposed).
- Inquiry & CRM workflow supporting `New → Contacted → Discovery → Proposal Sent → Won / Lost`, internal notes, and follow-up dates.
- Website settings, social links, SEO overrides, admin user management, and immutable activity logs.

## Dynamic Portfolio Requirements

Every project record must support: title, slug, tagline, category, industry, project type, project status, overview, business problem, proposed solution, features, our role, technologies, architecture, challenges, actual results, live/GitHub/demo/docs URLs, screenshots/gallery, video URL, LinkedIn/YouTube/other social URLs, SEO title & description, featured flag, display order, and publish status (`draft`, `published`, `archived`).

Required operations: create, edit, delete (with safeguard confirmation / prefer archive), publish, unpublish, archive, reorder, and preview.

> **Verification gate:** Candidate projects such as _CVify Pro_, _Edu Liaquatabad_, _LifeSync Hub_, and _Nikhaar_ must be verified for real facts and screenshots before publication. Do not invent results or metrics.

## Related Documents

- [03-scope-and-features.md](./03-scope-and-features.md)
- [09-database-schema.md](./09-database-schema.md)
- [26-acceptance-criteria.md](./26-acceptance-criteria.md)
