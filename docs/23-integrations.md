# 23 — Integrations

## Purpose

Tracks planned, legacy, and pending third-party integrations. **Do not install or enable any integration without approval.**

| Integration                           | Purpose                        | Current Status                            | Notes                                          |
| ------------------------------------- | ------------------------------ | ----------------------------------------- | ---------------------------------------------- |
| **MongoDB Atlas**                     | Primary database               | Proposed (Phase 7)                        | Schema drafted in `09-database-schema.md`      |
| **Cloudinary**                        | Media upload & optimization    | Proposed (Phase 9)                        | Signed/validated uploads only                  |
| **Email Provider** (e.g., Resend)     | Inquiry notification emails    | Pending selection                         | Choose before Phase 6/10                       |
| **Google Analytics (`G-0K5EEQB813`)** | Traffic analytics              | Found in `legacy/` — **Pending decision** | Confirm whether to retain; load lazily         |
| **Tawk.to Live Chat**                 | Live visitor chat widget       | Found in `legacy/` — **Pending decision** | Confirm whether to retain; evaluate perf/UX    |
| **HubSpot Script (`243357160.js`)**   | External CRM/tracking          | Found in `legacy/` — **Pending decision** | Confirm if still needed once custom CRM exists |
| **Google Search Console**             | SEO indexing & Core Web Vitals | Planned (Phase 12)                        | Verify once production domain is finalized     |

## Integration Standards

- Encapsulate every third-party SDK behind a small server-side wrapper in `src/server/integrations/`.
- Store all API keys in environment variables only.
- Avoid redundant client scripts that hurt performance or privacy.
