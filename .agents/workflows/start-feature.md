# Workflow: Start Feature

1. Read `AGENTS.md`, `AI_RULES.md`, and `project-management/STATUS.md`.
2. Confirm the feature is in scope in `docs/03-scope-and-features.md` and check `docs/24-decisions-log.md` for pending approvals.
3. Run `git status` to ensure a clean starting point and confirm the current branch.
4. Create a feature branch when working in multi-commit PRs: `git checkout -b feat/<short-name>`.
5. Inspect existing `src/` modules, components, and helpers to prevent duplication.
6. Read the relevant `.agents/rules/*.md` files (always `01`, `02`, `07`, plus task-specific rules).
7. Outline the minimal implementation plan and note any security, SEO, or performance considerations.
8. Follow `.agents/skills/implement-feature/SKILL.md` to execute and verify.
