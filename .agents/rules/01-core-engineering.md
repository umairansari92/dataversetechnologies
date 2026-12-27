---
trigger: always_on
description: Core engineering principles, separation of concerns, dependency discipline, and safe error handling for DataVerse Technologies.
---

# 01 — Core Engineering Rules

## Architecture & Modularity

- Keep clear separation of concerns across UI components, route handlers, domain services, validation schemas, and database access.
- Follow the single responsibility principle: split modules and components before they become hard to read or reason about.
- Reuse existing helpers in `src/lib/` and UI primitives in `src/components/ui/` before creating new ones.
- Avoid speculative abstractions — build for verified current requirements, not hypothetical future frameworks.

## Type Safety

- Strict TypeScript (`strict: true`, `noUncheckedIndexedAccess: true`) is mandatory.
- Do not use `any`, unsafe type assertions (`as SomeType` without narrowing), `@ts-ignore`, or `@ts-nocheck`.
- Validate all untrusted external input (HTTP bodies, query parameters, URL params, webhooks, environment variables) at runtime before trusting TypeScript types.

## Error Handling

- Never swallow errors silently with empty `catch` blocks.
- Throw explicit, contextual errors in server-side code and map them to safe, consistent responses at API boundaries.
- Never leak stack traces, internal paths, database errors, or secrets to clients.

## Dependencies & Supply Chain

- Do not install packages without a verified requirement, compatibility check with Next.js 16 and React 19, maintenance/license check, and `npm audit` review.
- Prefer standard platform APIs and installed utilities before adding libraries.
- Never blindly run major dependency upgrades that could introduce regressions or supply-chain risk.
- Never modify or delete `legacy/` without explicit user authorization.

## Verification Rule

- Never mark a task complete without running applicable checks (`npm run typecheck`, `npm run lint`, `npm run format:check`, `npm run build`, and `npm audit` when dependencies change).
