---
trigger: model_decision
description: Quality verification, testing layers, and Definition of Done requirements.
---

# 10 — Testing & Quality Rules

- Run baseline checks before reporting any task complete: `npm run typecheck`, `npm run lint`, `npm run format:check`, `npm run build` (when code/config changes), and `npm audit` (when dependencies change).
- Follow the continuous security loop in [docs/31-security-testing-plan.md](../../docs/31-security-testing-plan.md): threat review → test → document finding with evidence → fix → add regression test → retest → verify residual risk.
- Test negative, boundary, validation, and authorization-failure cases (missing/null/whitespace/oversized/unexpected fields, unauthenticated `401`, forbidden `403`, IDOR/BOLA, draft isolation, invalid uploads).
- Never claim a fix is verified just because code changed — a fix is verified only when a test confirms the weakness is no longer reproducible.
- Never disable tests, lint rules, or TypeScript checks just to make CI pass.
- Report exact command outputs honestly; never claim a check or scanner passed if it was skipped or unavailable.
- Reference [docs/19-testing-strategy.md](../../docs/19-testing-strategy.md).
