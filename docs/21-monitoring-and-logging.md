# 21 — Monitoring and Logging

## Purpose

Defines observability, structured logging, and privacy-safe auditing once backend services and production hosting go live.

## What to Log (Server-Side)

- **Operational events:** Startup config errors, unexpected API exceptions (with correlation `requestId`), DB connection issues, email delivery failures.
- **Security & Audit events (`activity_logs`):** Admin login successes/failures, lockouts, logout, user creation/role changes, project create/edit/publish/unpublish/archive/delete, settings updates, inquiry status changes.

## What Must Never Be Logged

- Passwords, password hashes, session tokens, cookies, API keys, DB URIs, or full `Authorization` headers.
- Unnecessary raw client PII or full private inquiry message bodies in plain console logs.

## Production Monitoring (Planned)

- Vercel Runtime Logs & Analytics (optional).
- Uptime monitoring for the primary public URL and health endpoint once created.
- Error tracking provider (TBD — evaluate Sentry or lightweight alternative in Phase 11).
- Google Search Console for crawl/indexing errors and Core Web Vitals field data.
