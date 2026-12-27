---
trigger: always_on
description: Mandatory OWASP ASVS 5.0.0 L2 (L3 evaluated for high-risk) security, zero-trust, privacy, file-inspection, auth, and secret-handling rules.
---

# 07 — Security & Privacy Rules (Mandatory)

## Baseline & Mindset

- Apply **Zero Trust**, **Defence in Depth**, **Least Privilege**, **Deny by Default**, **Fail Securely**, and **Complete Mediation**.
- Target **OWASP ASVS 5.0.0 Level 2** as the minimum verification baseline; evaluate **Level 3** for admin auth, sessions, privileged operations, account recovery, and sensitive data access.
- Cover all **OWASP Top 10:2025** categories (`A01`–`A10`) and test using **OWASP WSTG v4.2** methodology on authorized environments only.
- Never claim the app is "100% unhackable", "bank-certified", or formally ASVS-compliant without verification evidence.

## Untrusted Input & Secrets

- Never hardcode secrets, API keys, passwords, connection strings, private keys, or session signing keys in source code, tests, docs, logs, or `NEXT_PUBLIC_*` variables.
- Treat browser input, client validation, hidden fields, headers, URL params, IDs, uploaded files, browser storage, and third-party API responses as untrusted.
- Require **both** frontend validation (UX) and independent backend validation + server-side authorization (security boundary).

## Auth, Sessions & Access Control

- Enforce authentication **and** server-side authorization on every `/admin/**` page, Server Action, and `/api/admin/**` route handler — never rely on hidden UI or `robots.txt` for access control.
- Prefer opaque database-backed sessions in HTTP-only, `Secure` (production), `SameSite=Lax` (or `Strict`) cookies, rotated on login/privilege change and revoked on logout.
- Hash passwords with a vetted modern algorithm (Argon2id recommended). Protect login and recovery against enumeration, brute force, and credential stuffing.
- Use explicit security-sensitive naming (`requestingActor`, `targetUser`, `actorRoleLevel`, `requiredPermission`, `authorizedResourceScope`, `isActionAuthorized`).

## Complete File Inspection Policy

- Never trust filenames, extensions, or client-declared MIME types alone.
- Before accepting any upload for trusted use: enforce size limits, allowlist types, verify extension + MIME + magic-byte signature, run deterministic full-file malware scanning, detect archive bombs, generate safe server-controlled filenames, strip unnecessary metadata, quarantine until clean, and reject/quarantine when scanning is unavailable or inconclusive.

## Headers, Logging & Admin Isolation

- Protect against XSS (no unsanitized `dangerouslySetInnerHTML`), NoSQL injection, SSRF, open redirects, CSRF, path traversal, mass assignment, and exceptional-condition leaks.
- Exclude all admin routes from indexing (`robots: { index: false, follow: false }` and `robots.txt` disallow).
- Log security-relevant events without passwords, tokens, cookies, private keys, or unnecessary PII.
- Follow [docs/12-security-policy.md](../../docs/12-security-policy.md), [docs/29-security-verification-matrix.md](../../docs/29-security-verification-matrix.md), and [docs/31-security-testing-plan.md](../../docs/31-security-testing-plan.md).
