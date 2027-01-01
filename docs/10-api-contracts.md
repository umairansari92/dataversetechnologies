# 10 — API Contracts

## Purpose

Defines planned Next.js Route Handler endpoints (`route.ts`), conventions, and response shapes. The operations and draft contracts below are implemented. Older proposed routes remain for planning only.

> **Boundary rule (`ADR-005`):** Server Components should call `src/server/services/*` directly for internal reads instead of fetching these routes over HTTP. Use Route Handlers as the explicit API boundary for browser requests (forms, filters, admin mutations) and external integrations.

## Standard Response Envelope

```json
// Success
{ "success": true, "data": {}, "meta": { "page": 1, "limit": 20, "total": 42 } }

// Error
{ "success": false, "error": { "code": "VALIDATION_ERROR", "message": "Please check your input.", "fields": {} } }
```

## Request boundaries

The browser requests a draft review from the route handler. The BFF checks the origin, method, encoding, streamed length and request limit before parsing JSON. The server service applies a strict Zod schema and business validation. It accepts no query, persistence flags or arbitrary fields. Confirmation never means delivery. Only the project image endpoint in the operations table accepts media. It requires an active owner session, a current project and authenticated storage. Send a single unencoded binary body with matching `Content-Type` and `X-File-Extension` (without a dot). The maximum is 2 MiB or a lower configured limit. Oversize requests return 413, unsupported types or invalid containers 415, decoding or output failures 422 and unavailable storage configuration 503. Only the regenerated WebP can be staged. See [ADR-011](24-decisions-log.md).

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

The backend checks raw lengths and NFC-normalized lengths in UTF-16 units. The client and server both check the fields. Success returns `{"success":true,"data":{"valid":true}}` with no submitted content. This confirms validation only. `X-Inquiry-Delivery` is `manual` during setup and import or `direct` when the configured workspace accepts inquiries. The server enforces this independently and returns 503 for disabled intake. The visitor can submit the reviewed brief through the separate inquiry endpoint or use an email or WhatsApp draft addressed to the configured recipient. Invalid input produces a safe error envelope. Errors include 400 for invalid JSON or query parameters, 403 for origin mismatch, 405 for unsupported methods, 408 for a read exceeding five seconds, 413 for oversized bodies, 415 for unsupported media, 422 for field errors and 429 for throttling. The framework handles unsupported methods.

Mobile numbers may include a leading plus sign, spaces, periods, hyphens and parenthesized groups of digits. This is a format check only. A blank or omitted number stays out of the reviewed text and both contact links.

The limiter allows 15 checks per minute per bucket per process and bounds the map to 1,024 buckets. Outside Vercel, or without the platform header, requests share one bucket. Draft validation does not persist a request body. The separate inquiry endpoint stores confirmed submissions, checks shared rate limits and deduplicates in MongoDB. See the [operations handover](34-operations.md) for the retention decision required before launch.

## Operations endpoints

All browser writes require an allowed same-origin request. Use JSON unless specified. Admin pages read via the protected server data layer. Unknown fields are rejected. Sessions are host-only secure cookies. Responses are not shared-cacheable. Expect 401 for missing identity, 403 for denied or stale authorization, 409 for a stale record or duplicate slug, 422 for invalid input and 503 if a dependency is unavailable.

| Method and path                                            | Contract                                                                                                                                          |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| POST /api/inquiries                                        | Same fields as draft review. 201 after durable storage. 200 for an already saved duplicate within ten minutes. Both return `data.received`.       |
| POST /api/admin/session/login                              | Email, password and authenticator or recovery code. Rotate session on success.                                                                    |
| POST /api/admin/session/logout                             | Empty object. Revoke session and expire cookie.                                                                                                   |
| POST /api/admin/session/challenge or /verify-key           | Create a discoverable passkey request or verify its single-use ID and assertion.                                                                  |
| POST /api/admin/session/register, /save-key or /remove-key | Fresh owner session. Issue registration options, verify a credential or remove the key and revoke sessions.                                       |
| POST /api/admin/search                                     | Owner-only query string in a JSON q field. Return an opaque ID for a ten-minute inbox search.                                                     |
| POST /api/admin/inquiries/[id]                             | Update action with revision, status and note, or retry action for a recoverable notification.                                                     |
| POST /api/admin/projects                                   | Strict project input in `src/lib/cms.ts`. Revision zero creates a draft. Later saves require the current revision. Publish or archive via status. |
| DELETE /api/admin/projects                                 | Fresh owner, project ID, revision and explicit confirm flag. Soft deletion with separate cleanup.                                                 |
| POST /api/admin/projects/[id]/images                       | Raw bytes, matching Content-Type and X-File-Extension. Returns a temporary image ID and signed preview after inspection.                          |
| POST /api/admin/settings                                   | Fresh owner. Set notifications and featuredLimit from 1 to 4.                                                                                     |
| GET /api/maintenance                                       | Scheduled service only. Require bearer CRON_SECRET. Process bounded retry and cleanup batches.                                                    |

## Historical proposals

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
