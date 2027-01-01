# Operations handover

The public site can run without a database or mail account. To enable private access, provision an owner separately. There is no default password, public registration or Google sign-in.

## Staged setup and Gmail

Set variables in the DataVerse project under **Settings > Environment Variables**. Use the Production scope for production values. Redeploy after each configuration change. Use independent credentials for staging. On a trusted workstation, use a private, git-ignored `.env.local` for the operator commands below. Never commit populated values.

| `DATAVERSE_MODE` | Public website                                                                                                               | Private workspace                                                                                   |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `setup` or unset | The existing four projects and manual email or WhatsApp drafts remain available.                                             | Sign-in, direct intake and maintenance are disabled.                                                |
| `admin`          | The original public catalog and manual contact remain in place.                                                              | Sign in after database migration and owner enrollment. Prepare the projects and check their images. |
| `active`         | Published database records replace the original catalog. Visitors may submit inquiries to the database after reviewing them. | The inbox, project editor and configured notifications are available.                               |

For Gmail notifications, turn on Google 2-Step Verification for the sending account and create a dedicated [Google App Password](https://myaccount.google.com/apppasswords) named DataVerse. If your account does not allow App Passwords, leave delivery unconfigured while choosing a supported provider. Never use your normal password.

| Server variable              | Value                                                                       |
| ---------------------------- | --------------------------------------------------------------------------- |
| `GMAIL_USER`                 | Full Google mailbox address used to send notifications.                     |
| `GMAIL_APP_PASSWORD`         | The 16-character App Password for that mailbox. Store as a sensitive value. |
| `CONTACT_NOTIFICATION_EMAIL` | Private inbox for inquiry alerts. It can be the same address as the sender. |

Leave both `RESEND_API_KEY` and `RESEND_FROM_EMAIL` unset for Gmail. Mixed credentials disable delivery. Transport uses `smtp.gmail.com` over TLS on port 465. No Google OAuth client, SMTP host variables or Gmail credentials in the browser are needed. Enabling email alone does not enroll an admin or switch on intake.

## Owner sign-in

After the backup and permissions checks below, run `npm run db:migrate` and `npm run owner -- create` in a private terminal from the repository root. Use the same database and MFA encryption key in the app. Set `DATAVERSE_MODE=admin`, redeploy and open `/admin/login`. Use the owner email, the separate password you chose and a fresh code from your authenticator. The Gmail App Password is only used by the mail sender. Complete the staging and readiness checks before switching to `active`.

## What changed

The public contact form and the owner workspace use Next.js route handlers for browser writes. The handlers check origin, request size, rate limits and identity where required. Server services validate inputs again, check permission and use the MongoDB driver for transactions. Server Components read from the data layer directly. No second application server or separate login service is required.

- [Schema and indexes](09-database-schema.md) cover the owner, sessions, projects, media, inquiries, notifications, audit events and operational records.
- [Route contracts](10-api-contracts.md) describe public intake, admin operations and the scheduled worker. [Authentication](11-authentication-and-authorization.md) covers the single owner, second factors, session expiry and fresh sign-in checks.
- The private workspace includes `/admin/login`, `/admin`, `/admin/inquiries`, `/admin/inquiries/[id]`, `/admin/projects`, `/admin/projects/new`, `/admin/projects/[id]`, `/admin/activity`, `/admin/settings` and `/admin/security`. It supports private notes, status updates, manual notification retries and audit history. Search terms for inquiries are stored briefly under an owner-bound ID so personal details stay out of navigation URLs.
- The editor saves changes against a record revision and checks ownership of media. Draft, published, archived and soft-deleted projects have distinct visibility rules. The first image is the cover. Preview, order, featured placement, alternative text, SEO and optional GitHub and LinkedIn links are editable. LinkedIn posts open as links without third-party embeds.
- The homepage, `/portfolio`, `/portfolio/[slug]` and `/sitemap.xml` read published records. The homepage displays up to four featured projects. The portfolio shows twelve per page. Private and missing slugs return HTTP 404. Public project detail reads are deduplicated within a render.

## Setup sequence

1. Use Node 24 and `npm ci --ignore-scripts`. Set separate development, preview and production values following `.env.example`. Use an encrypted secret store and never send keys or recovery codes in chat. Only the site URL and Cloudinary account name are public.
2. Set `MONGODB_URI` and `MONGODB_DATABASE` for a dedicated MongoDB Atlas database. Use an SRV connection with validated TLS and restricted network access. The development alternative is a loopback replica set. Standalone databases cannot supply the required transactions. Do not point a preview at customer data.
3. Back up the target and verify restoration before any production migration. Run `npm run db:migrate` from a trusted terminal with temporary index management privileges. The additive migration can be repeated. It finishes by recording `001_operations`. Revert to the previous application to roll back and retain the new collections for reconciliation. Never discard leads or automatically drop indexes. Use separate runtime credentials with read and write permissions only on the collections in [the schema](09-database-schema.md). Restrict audit records to insert and read. Only the provisioner needs to create owners or change roles. Check these grants with the actual database operator before launch.
4. Generate an independent random 32-byte encryption key and store its base64 encoding as `MFA_ENCRYPTION_KEY`. Keep a secured backup outside the database. Provision from a private, unrecorded interactive terminal with `npm run owner -- create`. Enter name, email, a unique password of at least 15 characters and the current code after adding the displayed setup key in an authenticator. Store the eight recovery codes offline. The setup code is consumed, so wait for the next code. The unique owner constraint prevents a second bootstrap. `npm run owner -- disable` and `npm run owner -- enable` require the existing email, increment the revision and revoke sessions. Losing all factors requires an operator-assisted recovery process. Do not rotate the MFA key independently of the encrypted records.
5. Set `NEXT_PUBLIC_SITE_URL` to the exact HTTPS site origin before building. Configure Gmail as above. Alternatively, leave both Gmail variables unset and use `RESEND_API_KEY`, a verified `RESEND_FROM_EMAIL` and the private `CONTACT_NOTIFICATION_EMAIL`. The owner receives plain text with submission time, supplied details and an inbox link. Review only checks the brief. **Send inquiry** commits it. The manual email and WhatsApp options remain separate. No visitor autoresponder is enabled.
6. Set `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY` and `CLOUDINARY_API_SECRET` for a dedicated environment. Use authenticated signed delivery. Leave unsigned presets disabled. `PROJECT_IMAGE_MAX_BYTES` defaults to 2097152. The valid range is 1024 to 2097152 bytes. Higher settings disable uploads. The limit applies to both input and output.
7. Use owner-reviewed still JPEG, PNG, WebP or AVIF files up to 4096 pixels on each side and 8 million pixels total. The server verifies the container and fully decodes the image with Sharp. Only a new WebP up to 2048 pixels per side, stripped of source metadata, is eligible for signed upload. No separate scan service is required. This route has no antivirus verdict. See [ADR-011](24-decisions-log.md).
8. Provision an independent `CRON_SECRET` with at least 32 random characters. The Vercel schedule requests `GET /api/maintenance` daily at 02:15 UTC with a bearer token. For faster recovery configure a more frequent authenticated schedule on a supported plan. Each invocation handles up to ten due notifications and four images. A failed initial send can be retried manually from the inquiry. Gmail has no idempotency guarantee. A timeout with an unclear result or an interrupted SMTP send requires checking the mailbox before resending. Resend uses a stable event key with a 23-hour retry window. Both providers cap attempts at five. An accepted message is not proof of inbox delivery. No provider attempts occur without credentials. Monitor pending, failed and uncertain records and media cleanup retries.
9. Run `npm run check:operations` in the target environment. It checks presence and shape of configuration and a migrated database with an active owner. It does not send email or upload media. Test delivery, a signed upload, invalid image rejection and cleanup against an approved isolated staging environment before release. Agree on inquiry, inbox, logs and backup retention, then finalize the privacy notice. No automatic purge of business records is enabled.
10. After sign-in at `/admin/login`, open **Projects**. Save a draft with a title, tagline and verified HTTPS link before uploading images. The first image is the cover. Select up to five images and supply alt text. Save within one hour. Verify the preview, then publish. The public pages use only published database records. A fresh database starts empty. The prior catalog in `src/lib/projects.ts` remains public in `setup` and `admin` modes. In `active` mode there is no fallback to those entries. Reuse the verified titles to keep existing slugs. Copy verified links and approved images through the editor before selecting `DATAVERSE_MODE=active` and redeploying. No example links or test projects are seeded into a real database.

## Quality and operations

Use `npm run verify:release` with MongoDB 7 or newer on PATH or set `MONGOD_PATH` to the executable. The tests start a disposable loopback replica set, migrate twice and generate throwaway access material. Provider tests use controlled doubles. Test credentials are never application defaults. CI checks the downloaded test binary package against the pinned SHA256 before extraction.

For production, keep audit and access logs restricted. Do not capture request bodies, cookies, provider responses, password fields or contact details in monitoring. Alert on failed sign-ins, repeated access denials, stale notification leases, rejected images and media rows that reach six cleanup attempts. Investigate an uncertain delivery before resending. Removing an image detaches it transactionally and queues deletion with CDN invalidation. A signed asset URL previously shared can remain usable while the asset exists. Treat portfolio images as intended for publication and never upload confidential material.

## Local verification

Image pipeline and release checks updated January 2, 2027. Browser and layout checks below are from January 1, 2027.

| Check                    | Result                                                                                                                                                                                                                                                                                                              |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Release gate             | `npm run verify:release` passed. Formatting, ESLint, TypeScript, the Next.js production build and 45 tests passed with no skips.                                                                                                                                                                                    |
| Security                 | Static rules and credential scan passed. npm audit reported zero known vulnerabilities at test time. A separate check found no private integration variable names or session cookie name in the browser JavaScript.                                                                                                 |
| Persistence              | Real local MongoDB 7.0.50 replica set, repeat migration, transactional intake, duplicate handling, protected writes and publication checks passed. Test data was disposable.                                                                                                                                        |
| Browser                  | Headless Chromium submitted a brief with a mobile number, searched the inbox without disclosing the address in the URL, saved a private note and status, previewed and published a project and opened its public page. Owner sign-in, logout and a virtual passkey sign-in passed. No browser errors were recorded. |
| Layout and accessibility | Checked 360, 390, 768, 1024 and 1440 pixel widths, both palettes and the mobile drawer. No horizontal overflow was observed. Automated axe checks on the tested desktop views reported no violations. Physical devices and assistive technology still need manual review.                                           |
| External services        | Tests controlled provider responses to exercise retry, signing, rejection, image inspection and cleanup. No live email or cloud upload was performed in these tests.                                                                                                                                                |

**Release status.** Full activation requires all seven prerequisites checked by `npm run check:operations`. These are Atlas access, the MFA key, email settings, Cloudinary settings, the maintenance token, a canonical HTTPS address and a migrated target with an active owner. Complete the setup above, verify these checks on the target and test the providers in staging. The daily schedule can miss the Resend retry window. Use a more frequent schedule for unattended retries, or monitor and retry promptly in the inbox. The default setup deployment leaves the private workspace and delivery disabled.

## References

- [Google App Password requirements](https://support.google.com/accounts/answer/185833)

- [Resend with Next.js](https://resend.com/docs/send-with-nextjs) and [idempotency](https://resend.com/docs/dashboard/emails/idempotency-keys)
- [MongoDB transactions](https://www.mongodb.com/docs/drivers/node/current/crud/transactions/)
- [Cloudinary uploads](https://cloudinary.com/documentation/node_image_and_video_upload)
- [Sharp input options](https://sharp.pixelplumbing.com/api-constructor/) and [output metadata](https://sharp.pixelplumbing.com/api-output/)
