# 30 — Threat Model

## Purpose

Identifies trust boundaries, attacker personas, attack surfaces, and primary threats for **DataVerse Technologies** so controls are designed in before code is written.

_(Updated as features move from planned → implemented.)_

## Display preference

The browser controls the `dv-theme` cookie. Allowlist the two values before rendering, never interpolate input in CSS, and keep personalized HTML out of shared caches. Set a one-year maximum age, SameSite Lax, a host-only scope and Secure on HTTPS. This preference has no effect on authentication.

## Trust Boundaries

1. **TB-1: Public Browser ↔ Next.js Public App** — Everything from the browser (forms, query params, URLs, headers, cookies) is untrusted.
2. **TB-2: Admin Browser ↔ `/admin/**` & `/api/admin/**`** — Privileged boundary requiring authenticated opaque session + server-side RBAC + CSRF/Origin checks.
3. **TB-3: Next.js Server ↔ MongoDB Atlas** — Privileged data boundary requiring TLS, least-privilege DB credentials, and scoped queries.
4. **TB-4: Next.js Server ↔ Cloudinary / Email / Third-Party APIs** — External dependency boundary requiring signed requests, strict timeouts, response validation, and safe failure handling.
5. **TB-5: Uploaded file bytes and storage**. Only reconstructed owner images may cross this boundary under ADR-011. All other uploads require quarantine, full validation and malware scanning.

## Attacker Personas

- **Unauthenticated Internet Attacker:** Bots, scanners, spammers, credential stuffers targeting public forms, login routes, and exposed endpoints.
- **Compromised or Malicious Low-Privilege Admin (`viewer`/`editor`):** Attempts horizontal/vertical privilege escalation, role manipulation, or accessing unauthorized settings/users.
- **Malicious Content Submitter:** Uploads polyglot/malicious files, XSS payloads in inquiry fields, or SSRF URLs in project link fields.
- **Supply-Chain Attacker:** Compromised npm package, typo-squat dependency, or leaked secret in Git history.

## Primary Threats & Required Mitigations

| ID   | Threat                                                         | Attack Surface                                     | Severity       | Planned Mitigation                                                                                                                                                  |
| ---- | -------------------------------------------------------------- | -------------------------------------------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| T-01 | Unauthorized admin access / auth bypass                        | `/admin/**`, `/api/admin/**`                       | Critical       | Deny-by-default server-side session + RBAC on every route/action; never rely on UI hiding or `robots.txt`                                                           |
| T-02 | IDOR / BOLA & draft leakage                                    | `/api/projects/[slug]`, `/api/admin/*`             | High           | Enforce `status === "published"` on public queries and actor scope on admin queries                                                                                 |
| T-03 | Privilege escalation via mass assignment                       | `/api/admin/users`, profile/settings PATCH         | Critical       | Strict Zod allowlists; forbid client setting `role`/`permissions`/`isActive` on self                                                                                |
| T-04 | Brute force & credential stuffing                              | `/api/admin/auth/login`, password reset            | High           | Per-IP & per-email rate limits, temporary lockout, generic error messages, MFA evaluation                                                                           |
| T-05 | XSS via CMS/blog/inquiry content                               | Blog editor, case studies, CRM notes               | High           | React escaping, forbid unsanitized `dangerouslySetInnerHTML`, strict CSP, safe URL scheme check (`https:`/`http:` only)                                             |
| T-06 | NoSQL operator injection                                       | Search/filter/query params, JSON bodies            | High           | Zod primitive typing, explicit query building, never pass raw request objects to MongoDB                                                                            |
| T-07 | Malicious files, decoder resource exhaustion or path traversal | Owner project images                               | High           | Server-generated names, strict size and format checks, pixel limits, bounded Sharp processing, fresh WebP, restricted storage. No malware classification (ADR-011). |
| T-08 | SSRF / open redirect                                           | External URL fields, webhook/email hooks           | Medium–High    | Validate URL scheme/host allowlist; never blindly fetch user-supplied internal/metadata IPs                                                                         |
| T-09 | Spam, flooding & resource exhaustion                           | `/api/inquiries`, list endpoints, login            | Medium         | Rate limiting, honeypot, payload size caps, bounded pagination, request timeouts                                                                                    |
| T-10 | Secret/credential leakage                                      | Git repo, logs, `NEXT_PUBLIC_*`, error responses   | Critical       | `.env.local` gitignored, secret scans before commit, sanitized error responses, key rotation                                                                        |
| T-11 | Dependency / supply-chain compromise                           | `package.json`, `package-lock.json`, CI            | High           | Minimal dependencies, `npm audit`, review before install, lockfile integrity                                                                                        |
| T-12 | Fail-open error handling or internal details in responses      | Route handlers, media processing or storage outage | Medium to high | Reject on failure, return generic errors and restrict logs.                                                                                                         |

## Threat Model Maintenance

Review and update this document whenever a new route group, API endpoint, upload flow, external integration, or role is added.
