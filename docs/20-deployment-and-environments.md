# 20 — Deployment and Environments

For a setup deployment, leave `DATAVERSE_MODE` unset. Verify the demos, absence of project links, manual drafts and disabled login. This deployment needs no credentials. To publish projects, use `admin`. Only `active` also enables direct inquiry submission. Before enabling either mode, follow [operations setup](34-operations.md). Verify the target with `npm run check:operations` and test the complete provider workflow on staging.

## Purpose

Defines environment separation and the planned **Vercel** deployment process.

## Environments

| Environment     | Purpose                                   | Database (Planned)                     | Search Indexing                          |
| --------------- | ----------------------------------------- | -------------------------------------- | ---------------------------------------- |
| **Development** | Local machine (`http://localhost:3000`)   | Dedicated dev cluster / local          | `noindex`                                |
| **Preview**     | Vercel PR/branch preview URLs             | Staging/preview DB (never prod writes) | `noindex`                                |
| **Production**  | Live public domain (pending confirmation) | MongoDB Atlas production cluster       | Public routes indexed; `/admin/` blocked |

## Environment Variable Management

- Template: [.env.example](../.env.example) (placeholders only).
- Local values live in `.env.local` (gitignored).
- Preview and Production secrets are configured exclusively in Vercel Project Settings.
- Only intentionally public, non-sensitive values may use the `NEXT_PUBLIC_` prefix.

## Public release checks

The production hostname defaults to Vercel’s production project URL. Use Node 24 for release checks. GitHub Actions runs `npm run verify:release` for both preview and production in clean checkouts. Vercel repeats the source scan and dependency audit before building Next.js. Promote only the exact tree that passed both jobs and the branch deployment. Confirm the production status refers to the released commit. Verify `/portfolio`, `/interactive-demos`, the four project profiles and both palettes along with the standard checks.

## Release Flow (Phase 12)

1. Pass all checks in [19-testing-strategy.md](./19-testing-strategy.md) and `.agents/workflows/prepare-release.md`.
2. Merge/push to `main` (or preview branch first).
3. Inspect Vercel preview deployment and run smoke checks.
4. Confirm backups exist before any schema/data changes.
5. Promote to production, verify live routes (`/`, `/portfolio`, `/contact`, `/robots.txt`, `/sitemap.xml`, `/admin` auth gate).
6. Record release notes in [../project-management/RELEASE_NOTES.md](../project-management/RELEASE_NOTES.md) and `CHANGELOG.md`.
