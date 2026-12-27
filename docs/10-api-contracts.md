# 10 — API Contracts (Design Only)

## Purpose

Defines planned Next.js Route Handler endpoints (`route.ts`), conventions, and response shapes. **No API endpoints are implemented yet.**

> **Boundary rule (`ADR-005`):** Server Components should call `src/server/services/*` directly for internal reads instead of fetching these routes over HTTP. Use Route Handlers as the explicit API boundary for browser requests (forms, filters, admin mutations) and external integrations.

## Standard Response Envelope

```json
// Success
{ "success": true, "data": {}, "meta": { "page": 1, "limit": 20, "total": 42 } }

// Error
{ "success": false, "error": { "code": "VALIDATION_ERROR", "message": "Please check your input.", "fields": {} } }
```

## Planned Public Endpoints

| Method | Endpoint               | Purpose                                      | Auth / Protections                    |
| ------ | ---------------------- | -------------------------------------------- | ------------------------------------- |
| `GET`  | `/api/projects`        | List published projects (filtered/paginated) | Public; forces `status = "published"` |
| `GET`  | `/api/projects/[slug]` | Fetch single published case study            | Public; returns `404` for drafts      |
| `GET`  | `/api/services`        | List published services grouped by division  | Public                                |
| `GET`  | `/api/industries`      | List published industries                    | Public                                |
| `GET`  | `/api/blog`            | List published blog/insights posts           | Public; paginated                     |
| `GET`  | `/api/blog/[slug]`     | Fetch single published post                  | Public                                |
| `POST` | `/api/inquiries`       | Submit Contact or Get a Quote lead           | Public; rate-limited + Zod + honeypot |

## Planned Admin Endpoints (All Private & RBAC-Protected)

| Method             | Endpoint                                  | Purpose                                                |
| ------------------ | ----------------------------------------- | ------------------------------------------------------ |
| `POST`             | `/api/admin/auth/login`                   | Authenticate admin user; sets HTTP-only cookie         |
| `POST`             | `/api/admin/auth/logout`                  | Revoke session & clear cookie                          |
| `GET`              | `/api/admin/auth/session`                 | Return current authenticated actor summary             |
| `GET/POST`         | `/api/admin/projects`                     | List all projects (any status) / create draft          |
| `GET/PATCH/DELETE` | `/api/admin/projects/[projectId]`         | Read / update / archive or guarded delete              |
| `POST`             | `/api/admin/projects/[projectId]/publish` | Publish or unpublish project + revalidate cache        |
| `PATCH`            | `/api/admin/projects/reorder`             | Update `displayOrder` atomically                       |
| `GET/POST/PATCH`   | `/api/admin/services`                     | Manage services                                        |
| `GET/POST/PATCH`   | `/api/admin/industries`                   | Manage industries                                      |
| `GET/POST/PATCH`   | `/api/admin/testimonials`                 | Manage verified testimonials                           |
| `GET/POST/PATCH`   | `/api/admin/blog`                         | Manage blog posts                                      |
| `GET/POST/DELETE`  | `/api/admin/media`                        | List / sign or upload / delete media assets            |
| `GET/PATCH`        | `/api/admin/inquiries`                    | CRM list, filter, status transition, notes, follow-ups |
| `GET/PATCH`        | `/api/admin/settings`                     | Manage company settings & social links                 |
| `GET/POST/PATCH`   | `/api/admin/users`                        | Admin user management (Owner role only)                |
| `GET`              | `/api/admin/activity-logs`                | Read-only paginated audit logs                         |

## HTTP Status Codes

`200` OK · `201` Created · `204` No Content · `400` Bad Request · `401` Unauthorized · `403` Forbidden · `404` Not Found · `409` Conflict · `422` Validation Error · `429` Too Many Requests · `500` Internal Server Error.
