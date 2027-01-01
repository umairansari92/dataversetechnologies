# 12 — Security Policy

## Purpose

Establishes security, privacy, and secret-handling requirements across the entire DataVerse Technologies lifecycle.

## Threat Protections

| Threat                       | Planned Mitigation                                                                            |
| ---------------------------- | --------------------------------------------------------------------------------------------- |
| Unauthorized admin access    | Server-side session + RBAC verification on every admin page, action, and route handler        |
| Broken access control        | Explicit permission checks (`isActionAuthorized`) and least-privilege roles                   |
| NoSQL / operator injection   | Zod strict validation + explicit query building; no raw request objects passed to MongoDB     |
| Cross-Site Scripting (XSS)   | React escaping by default; forbid `dangerouslySetInnerHTML` unless strictly sanitized         |
| CSRF                         | `SameSite=Lax` cookies + Origin/Referer verification on state-changing routes                 |
| Brute-force & API abuse      | Rate limiting on login, contact, and quote endpoints + temporary account lockouts             |
| Credential / secret exposure | Environment variables only; `.env.local` gitignored; never prefix secrets with `NEXT_PUBLIC_` |
| Insecure file uploads        | Server-side MIME type allowlist, size limit, extension validation, Cloudinary signed uploads  |
| Information leakage          | Sanitized API errors, disabled `poweredByHeader`, no stack traces or raw DB errors            |
| Search indexing of admin     | `robots.txt` disallow `/admin/` & `/api/` + `noindex, nofollow` metadata on admin routes      |

## Complete File Inspection & Upload Policy (Mandatory)

**Owner project image exception.** Under [ADR-011](24-decisions-log.md), only `POST /api/admin/projects/[id]/images` replaces the malware scan, scanner quarantine and scan verdict in steps 4, 8 and 9. Require same origin, throttling, an active authorized owner, a current project and bounded bytes in memory. Check file boundaries and format, fully decode one still image, then re-encode from pixels with Sharp. Reject failures before storage. Only a validated metadata-free WebP may reach authenticated Cloudinary storage. Record `image.uploaded` only after successful staging. This event carries no antivirus verdict. All other requirements remain in force.

Every byte of an uploaded file must pass applicable inspection before trusted use — filenames, extensions, and client-declared MIME types are never sufficient:

1. Enforce strict request and file size limits.
2. Allow only explicitly approved file types (images/approved docs only).
3. Verify extension, declared MIME type, **and** actual file signature / magic bytes.
4. Run deterministic full-file malware scanning (AI text inspection cannot prove a binary is safe).
5. Detect dangerous archive structures / decompression bombs; reject or sandbox unsafe formats.
6. Inspect image dimensions / resource consumption and strip unnecessary metadata (e.g., EXIF GPS).
7. Generate safe server-controlled filenames (prevent path traversal) and never execute uploaded files.
8. **Quarantine** uploads until scanning completes; **fail closed** (reject/quarantine) if the scanner is unavailable or inconclusive.
9. Store private files outside executable paths with access-controlled storage and short-lived signed URLs where appropriate; record scan status in audit logs.

## Cryptography & Baseline HTTP Security Headers

- Never use vague marketing claims like "military-grade encryption" — specify exact vetted controls: **TLS 1.2+/1.3** in transit, **MongoDB Atlas / Cloudinary** encryption at rest (verify shared responsibility), **Argon2id** password hashing, **CSPRNG** session/reset tokens, platform-managed key storage, documented key rotation, and zero custom crypto algorithms.
- Configure baseline response headers in `next.config.ts` / `proxy.ts` (pending Phase 3/4): `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and `frame-ancestors 'none'` / `X-Frame-Options: DENY`.

## Secret Management & Server-Only Boundary

- Database access, credentials, auth, authorization, and sensitive business logic must live strictly inside `src/server/` and be guarded against Client Component imports (`server-only` module boundary once Phase 7 starts).
- Store local secrets in `.env.local` (never committed).
- Maintain placeholder keys only in `.env.example`.
- Store preview and production secrets in Vercel Environment Variables.
- Only intentionally public, non-sensitive values may use the `NEXT_PUBLIC_` prefix.
- If a secret is exposed, **revoke and rotate it immediately** — removing it from source code alone is insufficient.

See [29-security-verification-matrix.md](./29-security-verification-matrix.md), [30-threat-model.md](./30-threat-model.md), [31-security-testing-plan.md](./31-security-testing-plan.md), and [33-security-incident-response.md](./33-security-incident-response.md).

## Privacy & CRM Data Handling

- Collect only fields needed to respond to inquiries and quotes.
- Restrict CRM access to authenticated authorized admins.
- Do not sell, share, or expose client contact details publicly.
- Define inquiry retention and deletion periods in the public Privacy Policy before launch.
- Log security-relevant events without recording passwords, session tokens, or full message contents.
