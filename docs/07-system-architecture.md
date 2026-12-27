# 07 — System Architecture

## Purpose
Describes the current architecture and recommended target architecture for DataVerse Technologies.

## Architectural Principle
Keep the platform simple, single-repo, strongly typed, and maintainable. Introduce extra infrastructure only when a concrete requirement justifies it.

## Stack Status
| Component | Technology | Status |
|---|---|---|
| Frontend & SSR | Next.js `16.5.3` (App Router) + React `19.3.1` | Installed |
| Language | TypeScript `6.0.3` (strict) | Installed |
| Styling | Tailwind CSS `4.3.5` | Installed |
| Backend API | Next.js Route Handlers (`src/app/api/**`) | **Recommended** (vs. separate Express.js server) |
| Database | MongoDB Atlas | **Proposed** (pending Phase 3 approval) |
| Validation | Zod | **Proposed** (not yet installed) |
| Media storage | Cloudinary | **Proposed** (not yet installed) |
| Auth | HTTP-only cookie sessions + server-side RBAC | **Proposed** (not yet implemented) |
| Hosting | Vercel | **Planned** |

## High-Level Diagram
```text
Browser (International Visitors / Admin)
        │
        ▼
Next.js 16 App Router on Vercel
  ├── Public Routes (SSG / ISR / SSR)  ──► Optimized SEO HTML + Metadata
  ├── Admin Routes (/admin/**, noindex) ─► Server-side Auth & RBAC Check
  └── Route Handlers (/api/**)
        ├── Validation (Zod)
        ├── Rate Limiting / CSRF checks
        └── Server Services (src/server/**)
              ├── MongoDB Atlas (content, portfolio, CRM, audit logs)
              ├── Cloudinary (media uploads & transformations)
              └── Email Provider (inquiry alerts — provider TBD)
```

## Why Next.js Route Handlers First (Instead of Express.js)?
- Single repository, single Vercel deployment, zero CORS complexity between frontend and API.
- Shared TypeScript types and validation schemas across forms and endpoints.
- Sufficient for CRUD, CMS, CRM, auth, and webhook/email integrations.
- A separate Express.js service should only be introduced later if persistent WebSockets, heavy background workers, or independent scaling become real requirements.

See [24-decisions-log.md](./24-decisions-log.md) (ADR-002) — this remains a recommendation until Phase 3 sign-off.
