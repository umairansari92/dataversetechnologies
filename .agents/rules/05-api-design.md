---
trigger: model_decision
description: REST API contract, validation, status code, pagination, and rate-limiting standards.
---

# 05 — API Design Rules

- Use consistent resource-oriented endpoints under `/api/` (for example, `/api/projects`, `/api/inquiries`, `/api/admin/projects`).
- Validate request body, query parameters, route params, relevant headers, `Content-Type`, and payload size with strict reusable Zod schemas (once approved and installed); reject unexpected fields to prevent mass assignment.
- Authorization is separate from validation: after validating input, independently verify authenticated identity, active account status, role/permission, target resource ownership/scope, and current resource state.
- Return consistent JSON envelopes with clear HTTP status codes (`200`, `201`, `204`, `400`, `401`, `403`, `404`, `409`, `413`, `415`, `422`, `429`, `500`).
- Use explicit bounded pagination (`page`, `limit`, server-enforced maximum) for list endpoints so unbounded queries cannot cause resource exhaustion.
- Never expose internal MongoDB error objects, stack traces, or raw field paths in public responses.
- Protect public mutating endpoints (contact, quote, login) with rate limiting, input size limits, Origin/Referer checks where applicable, and spam protection.
- Document every new or changed endpoint in [docs/10-api-contracts.md](../../docs/10-api-contracts.md).
