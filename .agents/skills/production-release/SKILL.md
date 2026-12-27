---
name: production-release
description: Guides release readiness checks, environment verification, changelog updates, backup confirmation, and Vercel deployment procedures. Use when preparing a milestone or production release.
---

# Production Release Skill

## Purpose

Execute safe, predictable, reversible releases to Vercel preview and production environments.

## Steps

1. Confirm all milestone acceptance criteria and **Security + SEO Release Gates** in [docs/26-acceptance-criteria.md](../../../docs/26-acceptance-criteria.md) are met.
2. Run the `security-review`, `seo-review`, and `testing-and-verification` skills (including `npm audit` and secret scan).
3. Confirm no unresolved Critical or High security findings exist without explicit documented owner risk acceptance.
4. Confirm required production environment variables are set in Vercel (never committed to Git).
5. Confirm database backups and a **tested** restore/rollback strategy are in place ([docs/22-backup-and-recovery.md](../../../docs/22-backup-and-recovery.md)).
6. Confirm incident response contacts and logging/alerting are ready ([docs/33-security-incident-response.md](../../../docs/33-security-incident-response.md)).
7. Update `CHANGELOG.md`, `project-management/RELEASE_NOTES.md`, and `project-management/STATUS.md`.
8. Check `git status` and `git diff`; commit using Conventional Commits and push after approval.
9. Verify preview deployment before promoting to production; run post-deploy smoke checks on key routes, headers, `/robots.txt`, `/sitemap.xml`, and `/admin` auth gate.

## Required Checks

- Clean production build, zero unaccepted Critical/High security findings, verified canonical domain, validated structured data, and working contact/admin flows.

## Deliverables

- Release readiness report, updated release notes, and verified deployment checklist.
