---
name: create-api-endpoint
description: Designs and implements a Next.js Route Handler API endpoint with validation, authorization, error handling, and contract documentation. Use when creating or modifying routes under src/app/api/.
---

# Create API Endpoint Skill

## Purpose

Ensure every API endpoint is secure, validated, consistently shaped, and documented.

## Steps

1. Review [04-backend-nodejs.md](../../rules/04-backend-nodejs.md), [05-api-design.md](../../rules/05-api-design.md), and [07-security.md](../../rules/07-security.md).
2. Confirm the endpoint contract (method, path, request schema, response shape, auth requirement, status codes).
3. Define strict runtime validation (Zod once installed) for body, query params, and route params.
4. Enforce server-side authentication and authorization for any non-public or mutating admin route.
5. Add rate limiting / spam controls for public mutating endpoints (contact, quote, auth).
6. Use meaningful parameter names (`request`, `response`, `requestingActor`, `validatedPayload`).
7. Delegate domain logic to `src/server/` services; handle errors cleanly without leaking internals.
8. Update [docs/10-api-contracts.md](../../../docs/10-api-contracts.md).

## Required Checks

- Valid, invalid, unauthenticated, and unauthorized requests behave as specified.
- `typecheck`, `lint`, and `build` pass.

## Deliverables

- Implemented Route Handler, validation schema, updated API contract doc, and test/verification notes.
