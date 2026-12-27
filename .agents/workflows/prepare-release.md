# Workflow: Prepare Release

1. Verify all acceptance criteria for the target milestone in `docs/26-acceptance-criteria.md`.
2. Run `.agents/skills/security-review/SKILL.md`.
3. Run `.agents/skills/seo-review/SKILL.md` for public routes.
4. Run `.agents/workflows/run-quality-checks.md`.
5. Confirm environment variables in Vercel match `.env.example` (no missing critical vars, no secrets in Git).
6. Confirm database backup & rollback readiness (`docs/22-backup-and-recovery.md`).
7. Update `CHANGELOG.md`, `project-management/RELEASE_NOTES.md`, and `project-management/STATUS.md`.
8. Check `git status` and `git diff`, stage intended files only, commit with a Conventional Commit message, and push after approval.
9. Validate the Vercel preview deployment before promoting to production.
