# 07 — System Architecture

## Purpose

Describes the current architecture and recommended target architecture for DataVerse Technologies.

## Architectural Principle

Keep the platform simple, single-repo, strongly typed, and maintainable. Introduce extra infrastructure only when a concrete requirement justifies it.

## Stack Status

| Component      | Technology                                         | Status                                                      |
| -------------- | -------------------------------------------------- | ----------------------------------------------------------- |
| Frontend & SSR | Next.js `16.5.3` (App Router) + React `19.3.1`     | Installed                                                   |
| Language       | TypeScript `6.0.3` (strict)                        | Installed                                                   |
| Styling        | Tailwind CSS `4.3.5`                               | Installed                                                   |
| Backend API    | Next.js Route Handlers (`src/app/api/**/route.ts`) | **Confirmed (`ADR-005`)** — single full-stack app initially |
| Database       | MongoDB Atlas                                      | Implemented locally, Atlas pending                          |
| Validation     | Zod                                                | Installed                                                   |
| Media storage  | Cloudinary                                         | Installed                                                   |
| Auth           | HTTP-only cookie sessions + server-side RBAC       | Implemented, owner setup pending                            |
| Hosting        | Vercel                                             | **Planned**                                                 |

## Confirmed Architecture Rules (`ADR-005`)

- **One repository, one Next.js App Router application, one deployment initially** — strict logical separation via folders and server/client boundaries.
- **Server Components by default:** Use Client Components (`"use client"`) only when browser interactivity, event handlers, browser APIs, or client state is required.
- **Direct server-side reads in Server Components:** Call `src/server/services/**` directly rather than making unnecessary internal HTTP calls to `/api/**`.
- **Route Handlers as the explicit API boundary:** Use `route.ts` for browser mutations/requests (forms, admin actions) and external integrations.
- **Strict server-only isolation:** Database access, credentials, auth, authorization, and sensitive business logic live exclusively in `src/server/` (guarded with `server-only` when Phase 7 starts) and must never be imported into Client Components.
- **When to split into a separate backend:** Only consider Express/NestJS or dedicated services later if a genuine independent mobile API, heavy long-running background worker, or independent scaling need arises — with documented ADR justification and owner approval.

## High-Level Diagram

```text
Browser (International Visitors / Admin)
        │
        ▼
Next.js 16 App Router (One Repo / One Deployment)
  ├── (public)/  Server Components by default  ──► Direct calls to src/server/services/
  ├── (admin)/   Private noindex routes        ──► Server-side Auth & RBAC check
  └── api/       Route Handlers (route.ts)     ──► Explicit boundary for browser/external calls
        │
        ▼
src/server/ (Strictly Server-Only)
  ├── validation/      (Zod — independent of frontend UX validation)
  ├── security/        (Rate limiting, CSRF/Origin checks, upload inspection)
  ├── authentication/  (Opaque DB-backed HTTP-only cookie sessions)
  ├── authorization/   (Deny-by-default RBAC & scoped access)
  ├── services/        (Domain business logic)
  └── database/        (MongoDB Atlas — private server connection only)
```

See [24-decisions-log.md](./24-decisions-log.md) (`ADR-005`).
