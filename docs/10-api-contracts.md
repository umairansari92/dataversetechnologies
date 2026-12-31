# 10 — API Contracts

## Purpose

Defines planned Next.js Route Handler endpoints (`route.ts`), conventions, and response shapes. The public draft check below is implemented. Lead submission and administrative endpoints remain proposed.

> **Boundary rule (`ADR-005`):** Server Components should call `src/server/services/*` directly for internal reads instead of fetching these routes over HTTP. Use Route Handlers as the explicit API boundary for browser requests (forms, filters, admin mutations) and external integrations.

## Standard Response Envelope

```json
// Success
{ "success": true, "data": {}, "meta": { "page": 1, "limit": 20, "total": 42 } }

// Error
{ "success": false, "error": { "code": "VALIDATION_ERROR", "message": "Please check your input.", "fields": {} } }
```

## Request boundaries

The browser requests a draft review from the route handler. The BFF checks the origin, method, encoding, streamed length and request limit before parsing JSON. The server service applies a strict Zod schema and business validation. It accepts no query, persistence flags or arbitrary fields. Confirmation never means delivery. The media handler is internal code with no route. Do not expose it without a verified session provider, restricted storage and a working full-byte scanner.

## Local implementation of draft validation

`POST /api/drafts/validate` is public, same-origin and stateless apart from temporary request counters. It accepts a UTF-8 JSON object up to 8,192 bytes. Only the string fields below are accepted. Older clients may omit `mobileNumber`. All other keys must be present.

| Field        | Limit | Contract                                                           |
| ------------ | ----- | ------------------------------------------------------------------ |
| fullName     | 80    | At least one letter                                                |
| email        | 254   | Single address, domain with a suffix                               |
| mobileNumber | 32    | Optional, blank or 7 to 15 digits in local or international format |
| company      | 120   | Empty allowed                                                      |
| interest     | 48    | A configured division title or Help me decide                      |
| budget       | 48    | Empty or one of the UI options in USD                              |
| description  | 900   | At least ten characters, with text or digits. LF allowed           |
| website      | 0     | Empty honeypot                                                     |

The backend checks raw lengths and NFC-normalized lengths in UTF-16 units. The client and server both check the fields. Success returns `{"success":true,"data":{"valid":true}}` with no submitted content. This confirms validation only. The browser builds an encoded draft for a fixed recipient. The user sends it separately. Invalid input produces a safe error envelope. Errors include 400 for invalid JSON or query parameters, 403 for origin mismatch, 405 for unsupported methods, 408 for a read exceeding five seconds, 413 for oversized bodies, 415 for unsupported media, 422 for field errors and 429 for throttling. The framework handles unsupported methods.

Mobile numbers may include a leading plus sign, spaces, periods, hyphens and parenthesized groups of digits. This is a format check only. A blank or omitted number stays out of the reviewed text and both contact links.

The limiter allows 15 checks per minute per bucket per process and bounds the map to 1,024 buckets. Outside Vercel, or without the platform header, requests share one bucket. No request body is persisted. Before introducing lead storage or message delivery, add durable distributed limits, retention controls and the separately reviewed submission contract.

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
