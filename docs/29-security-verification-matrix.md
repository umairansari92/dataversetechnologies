# 29 — Security Verification Matrix

## Operations verification

The following local checks supersede the earlier adapter-only status. Production evidence remains outstanding.

| Boundary            | Evidence                                                                                                                                                                                             | Remaining verification                                                        |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Setup               | Manual drafts, no built-in project links, disabled workspace and no direct intake in setup                                                                                                           | Confirm preview and production defaults                                       |
| Gmail               | Simulated SMTP rejection, retry, timeout, interrupted lease, fixed recipient and mixed configuration rejection                                                                                       | Verify mailbox access and delivery on isolated staging                        |
| Identity and writes | Real loopback replica set, role, deactivation, revision change, MFA reuse, logout, expiration, cross-origin denial and fresh session tests                                                           | Hosted login, production network grants, incident recovery                    |
| Contact             | Concurrent duplicate protection, persistent inquiry after provider error, retry claim and idempotency tests                                                                                          | Verified domain, delivery and retention                                       |
| Media               | Owner route, origin, session revocation, type and signature, dimensions and byte caps, corrupt input, static WebP reconstruction, metadata removal, authenticated storage mock and cleanup (ADR-011) | Real Cloudinary storage, CDN invalidation. No malware verdict for this route. |
| Portfolio           | Database-only lists, pagination, featured limit, draft isolation, unpublished 404, metadata, sitemap and guarded deletion                                                                            | Check published records before enabling admin                                 |

A local regression initially returned HTTP 200 with a not-found body for a draft because streaming started first. The project layout now verifies visibility before the loading boundary. An integration test checks both unpublished responses and public content isolation.

## Purpose

Maps **DataVerse Technologies** security controls to current official industry standards, records authoritative source versions and review dates, and tracks implementation status honestly.

> **Assurance Disclaimer:** Security goals are built around defence-in-depth, zero trust, and verifiable controls. DataVerse Technologies does **not** claim to be "100% unhackable", "bank-certified", or formally ASVS-compliant until verification evidence is completed.

## Homepage release controls, 2026-12-30

Theme preference tests check a valid selection, an invalid token and the default, including the absence of public caching for personalized markup. The display preference carries no credentials.

| Scope            | Verification                                                                                                                                                                                                     | Remaining work                                                                                                                                                                                          |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Public HTML      | Fresh nonce, same-origin scripts, deny framing, reduced browser permissions, server-rendered metadata. See `tests/experience.test.mjs`.                                                                          | Inline CSS remains for framework styles. Check edge caching and live headers after an authorized deployment.                                                                                            |
| Drafts           | Same-origin POST, JSON only, no CORS grants, byte and time limits, Zod validation and honeypot. Safe responses, no payload logging or database calls.                                                            | Counters are per process. Add distributed controls before accepting leads.                                                                                                                              |
| Protected access | `tests/private-boundary.test.mjs` exercises hashing, rotation, disabled and expired sessions, editor scope, role rejection and revocation during scanning.                                                       | Test adapters only. Identity, audit retention, database restrictions and multi-instance enforcement need live verification.                                                                             |
| Media            | Private in-memory WebP only. Enforce 2 MiB, simple extension, type, RIFF length and signature, scanner digest and count, single frame, decode limits and metadata removal. Recheck authorization before writing. | Simulated scan verdicts only. No upload endpoint. A real scanner, storage and access review are required.                                                                                               |
| Pipeline         | `npm run verify:release` runs project-specific static source and secret rules, image decoding, npm audit, formatting, lint, type generation, typecheck, build and tests.                                         | Block high and critical findings. Review lower findings with an owner, resolution and residual risk before release. Local rules do not cover complete Git history or substitute for independent review. |

## Authoritative Standards Registry (Reviewed: 2026-12-27)

| Standard                                                   | Version / Status                                                                                     | Official Source                                                                                                     | Primary Docs Using It        |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| **OWASP ASVS**                                             | `5.0.0` (Stable, released May 30, 2025; 17 chapters)                                                 | [asvs.owasp.org](https://asvs.owasp.org/)                                                                           | `11`, `12`, `29`, `31`       |
| **OWASP Top 10**                                           | `2025` (Current released edition)                                                                    | [top10.owasp.org](https://top10.owasp.org/)                                                                         | `12`, `29`, `30`, `31`       |
| **OWASP WSTG**                                             | `v4.2` (Stable; v5.0 in development — not baseline)                                                  | [wstg.owasp.org/v4.2](https://wstg.owasp.org/v4.2/)                                                                 | `19`, `31`                   |
| **OWASP Cheat Sheet Series**                               | Living reference                                                                                     | [cheatsheetseries.owasp.org](https://cheatsheetseries.owasp.org/)                                                   | `11`, `12`, `31`             |
| **NIST SSDF (SP 800-218)**                                 | `v1.1` Final (Feb 2022) _(Rev. 1 / v1.2 Draft Dec 2025 noted as draft; SP 800-218A Jul 2024 for AI)_ | [csrc.nist.gov/projects/ssdf](https://csrc.nist.gov/projects/ssdf)                                                  | `29`, `19`, `20`, `33`       |
| **Next.js / Node.js / MongoDB / Cloudinary / Vercel Docs** | Current official platform docs                                                                       | `node_modules/next/dist/docs/`, `nodejs.org`, `mongodb.com/docs`, `cloudinary.com/documentation`, `vercel.com/docs` | `07`, `09`, `12`, `20`, `23` |

## Verification Level Strategy

- **Minimum Application Baseline:** **OWASP ASVS 5.0.0 Level 2 (L2)** for all public and admin features handling business data, inquiries, CMS content, and sessions.
- **Level 3 (L3) Evaluation Targets (High-Risk Areas):** Admin authentication, privileged operations, account recovery, session management, RBAC/authorization, sensitive CRM data access, and security-critical administrative settings.

## OWASP Top 10:2025 Mapping & Current Status

| Category                                                   | Key Control Area                                                                                                                                          | Target Level                  | Current Status                                      |
| ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- | --------------------------------------------------- |
| **A01:2025 — Broken Access Control** _(now includes SSRF)_ | Server-side RBAC, deny-by-default, IDOR/BOLA checks, DB-scoped queries, SSRF URL allowlists, redirect validation                                          | L2 (L3 for admin authz)       | Planned (no admin/API yet)                          |
| **A02:2025 — Security Misconfiguration**                   | HTTP security headers (CSP, HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, frame protection), `poweredByHeader: false`, prod defaults | L2                            | Local response headers tested                       |
| **A03:2025 — Software Supply Chain Failures**              | Lockfile integrity, `npm audit`, dependency review before install, license/provenance checks, CI/CD hygiene                                               | L2                            | Active (`npm audit`: `0` vulns on 2026-12-27)       |
| **A04:2025 — Cryptographic Failures**                      | TLS in transit, Atlas encryption at rest, Argon2id password hashing, CSPRNG session tokens, key rotation, no custom crypto                                | L2 (L3 for admin credentials) | Planned (Phase 7–8)                                 |
| **A05:2025 — Injection**                                   | Strict Zod schemas, NoSQL operator injection defense, parameterized/safe queries, context-specific output encoding, XSS prevention                        | L2                            | Draft checks implemented, database controls pending |
| **A06:2025 — Insecure Design**                             | Threat modeling, abuse-case review, rate limiting, business logic & state-transition guards, fail-closed upload quarantine                                | L2                            | Active (documented in `30-threat-model.md`)         |
| **A07:2025 — Authentication Failures**                     | Opaque DB sessions, HTTP-only/Secure/SameSite cookies, login rate limits, lockouts, enumeration resistance, MFA evaluation for admins                     | L2 (L3 evaluated)             | Planned (Phase 8)                                   |
| **A08:2025 — Software or Data Integrity Failures**         | Complete file-byte inspection, malware scanning, archive bomb checks, safe CI builds, mass-assignment rejection                                           | L2                            | Planned (Phase 7–9)                                 |
| **A09:2025 — Security Logging and Alerting Failures**      | Tamper-resistant `activity_logs`, auth/authz failure logs, alerting on spikes/lockouts, zero secrets/PII in logs                                          | L2                            | Planned (Phase 8–11)                                |
| **A10:2025 — Mishandling of Exceptional Conditions**       | Centralized error handling, fail-secure behavior, request timeouts, bounded payloads, zero stack traces leaked                                            | L2                            | Planned (Phase 7+); doc baseline active             |

## NIST SSDF (SP 800-218 v1.1) Alignment

- **PO (Prepare Organization):** Governance (`AGENTS.md`, `AI_RULES.md`, `.agents/rules/`), role definitions, security release gates.
- **PS (Protect Software):** Git hygiene, secret scanning, branch discipline, least-privilege Vercel/Atlas access.
- **PW (Produce Well-Secured Software):** Threat modeling (`30-threat-model.md`), Zod + server authz, `npm audit`, WSTG testing (`31-security-testing-plan.md`).
- **RV (Respond to Vulnerabilities):** Incident response playbook (`33-security-incident-response.md`), regression tests, retest verification before closure.

## Services and Interactive Demos preview checks

- Run `node --test tests/services.test.mjs` after the build with the same `VERCEL_ENV`. Check the main navigation, all six detail links, the three division targets, indexing and the absence of submission or file controls in the demo.
- Follow the link from `/services` to `/interactive-demos`. Test dashboard range and keyboard controls, inquiry routing, preset chat responses, and subscription plan, seat limits and sample totals. Check reset, reload, local state isolation, reduced motion and narrow screens. Verify that no demo submits information or initiates a payment.
- Review the complete changed file list, source diffs, encodings, control characters, dependencies and secret scan before pushing. Keep demo values independent of URL parameters and browser storage.
- These examples have no server endpoint. Any future live input or upload needs independent server validation and the controls in the security policy before acceptance.

## Midnight review branch

- The only new boundary is the public draft checker. It accepts no files, user-selected destinations, database commands or privileged operations. It validates the exact field set and types, sizes, allowed values, controls, MIME, origin and request method. It returns no submitted text and uses no-store responses.
- A local browser test initially exposed a false rejection for a loopback origin. Match the protocol and host including the port and reject cross-site fetches. Regression tests cover legitimate drafts, a different origin, oversized payloads, invalid types and choices, extra fields, honeypot input, hidden controls and repeated requests.
- Keep the CSP, including the self-only connection rule. Models, scripts, posters and fonts are local. The client checks for CPU rendering locally to offer opt-in motion. No graphics identifier is transmitted or stored.
- Per-instance throttling limits resource use but cannot enforce a shared quota across deployments. External draft apps receive the prepared text when a visitor opens the link. No delivery is assumed. Verify contacts and complete legal review before release. These checks provide targeted evidence only. Full ASVS assessment remains open.

## Related Documents

- [11-authentication-and-authorization.md](./11-authentication-and-authorization.md)
- [12-security-policy.md](./12-security-policy.md)
- [30-threat-model.md](./30-threat-model.md)
- [31-security-testing-plan.md](./31-security-testing-plan.md)
