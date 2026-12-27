---
trigger: model_decision
description: Backend and server-side Node.js conventions for Next.js Route Handlers and future domain services.
---

# 04 — Backend & Node.js Rules

- Use Next.js Route Handlers (`src/app/api/**`) as the initial backend architecture; do not introduce a separate Express.js server without an approved ADR in `docs/24-decisions-log.md`.
- Keep Route Handlers thin: enforce HTTP method & `Content-Type` → enforce size limits → parse & validate complete input → check auth & server-side authorization (`isActionAuthorized`) → delegate business logic to `src/server/` services → return structured safe response.
- Never place database queries, password hashing, crypto keys, or secret access directly inside React components.
- Validate required environment variables once in a server-only config module and fail fast on missing critical variables.
- Enforce request timeouts, streaming limits for large payloads, and explicit safe error handling (OWASP Top 10:2025 `A10` — mishandling of exceptional conditions).
- Prevent prototype pollution, unsafe object merging, command injection, path traversal, open redirects, and SSRF.
- Use clear parameter names: `request` (not `req`), `response` (not `res`).
- Log structured operational and security events on the server without logging passwords, tokens, cookies, full API keys, or unnecessary client PII.
- Handle unexpected exceptions centrally and return safe, generic error messages to clients.
