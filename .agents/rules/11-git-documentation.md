---
trigger: model_decision
description: Git commit discipline, branch hygiene, changelog maintenance, and documentation synchronization.
---

# 11 — Git & Documentation Rules

- Always inspect `git status` and `git diff` before staging or committing.
- Scan intended files for accidental secrets, tokens, private keys, database URIs, or `.env` files before committing — never print discovered secret values into logs or reports.
- Stage only files relevant to the current task — never blindly run `git add .` when unrelated changes exist.
- Never commit `.env.local`, credentials, `.next/`, `node_modules/`, or temporary scratch files.
- Never force-push or perform destructive Git operations without explicit user approval.
- Use Conventional Commits (`feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`, `perf:`, `security:`).
- Keep `docs/`, `project-management/STATUS.md`, `docs/24-decisions-log.md`, `docs/29-security-verification-matrix.md`, and `CHANGELOG.md` synchronized when features, schemas, endpoints, security controls, or decisions change.
- Always state clearly what is implemented vs. planned vs. pending approval.
