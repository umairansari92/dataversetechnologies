# 23 — Integrations

## Purpose

Tracks planned, legacy, and pending third-party integrations. **Do not install or enable any integration without approval.**

| Integration                           | Purpose                        | Current Status                            | Notes                                          |
| ------------------------------------- | ------------------------------ | ----------------------------------------- | ---------------------------------------------- |
| **MongoDB Atlas**                     | Primary database               | Gateway installed, Atlas pending          | Schema drafted in `09-database-schema.md`      |
| **Cloudinary**                        | Media upload & optimization    | Installed, live test pending              | Signed/validated uploads only                  |
| **Gmail SMTP**                        | Owner inquiry notifications    | Transport tested with simulated responses | Dedicated App Password, exclusive with Resend  |
| **Resend**                            | Inquiry notification emails    | Outbox implemented                        | Verified sender required                       |
| **Google Analytics (`G-0K5EEQB813`)** | Traffic analytics              | Found in `legacy/` — **Pending decision** | Confirm whether to retain; load lazily         |
| **Tawk.to Live Chat**                 | Live visitor chat widget       | Found in `legacy/` — **Pending decision** | Confirm whether to retain; evaluate perf/UX    |
| **HubSpot Script (`243357160.js`)**   | External CRM/tracking          | Found in `legacy/` — **Pending decision** | Confirm if still needed once custom CRM exists |
| **Google Search Console**             | SEO indexing & Core Web Vitals | Planned (Phase 12)                        | Verify once production domain is finalized     |

## Integration Standards

- Encapsulate every third-party SDK behind a small server-side wrapper in `src/server/integrations/`.
- Store all API keys in environment variables only.
- Avoid redundant client scripts that hurt performance or privacy.
