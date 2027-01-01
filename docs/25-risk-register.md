# 25 — Risk Register

## Purpose

Tracks key technical, security, business, and delivery risks with practical mitigations.

| ID   | Risk                                                                          | Likelihood | Impact   | Mitigation                                                                                                                                                 |
| ---- | ----------------------------------------------------------------------------- | ---------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| R-01 | Scope creep building full CMS/CRM before public site launches                 | High       | Medium   | Deliver in phased milestones; keep Phase 4–6 clean and strictly scoped                                                                                     |
| R-02 | Publishing unverified project facts or placeholder claims                     | Medium     | High     | Verification gate before publishing any project; strict honesty rule in `AI_RULES.md`                                                                      |
| R-03 | Broken access control / exposed admin routes                                  | Low–Med    | Critical | Server-side session + RBAC on every admin route, action, and API; mandatory `security-review`                                                              |
| R-04 | Poor Core Web Vitals from unoptimized legacy PNGs (up to 4.5 MB each)         | High       | Medium   | Compress/convert before copying to `public/` or uploading to Cloudinary; always use `next/image`                                                           |
| R-05 | Credential/secret leakage in Git or client bundles                            | Low        | Critical | `.env.local` gitignored, `.env.example` placeholders only, never expose secrets via `NEXT_PUBLIC_`                                                         |
| R-06 | Weak SEO despite using Next.js                                                | Medium     | Medium   | Unique metadata, real case-study depth, sitemap, internal linking, Search Console monitoring                                                               |
| R-07 | Spam or bot floods on Contact / Quote forms                                   | High       | Medium   | Server-side validation, honeypot, rate limiting, and optional CAPTCHA later                                                                                |
| R-08 | Uncommitted Phase 1 changes mixed into unrelated commits                      | Medium     | Low      | Always inspect `git status` and stage explicit paths                                                                                                       |
| R-09 | Malicious uploads or decoder flaws                                            | Medium     | High     | Owner images only under ADR-011. Enforce input and output bounds, patch Sharp, reconstruct from pixels, sign only WebP. Scan and quarantine other uploads. |
| R-10 | Missing HTTP security headers (`CSP`, `HSTS`, `X-Content-Type-Options`, etc.) | Medium     | Medium   | Implement header policy in `next.config.ts` / `proxy.ts` before public launch (`KI-06`)                                                                    |
