# Workflow: Fix Bug

1. Reproduce the bug reliably and capture exact error messages, stack traces, or steps.
2. Inspect the relevant code path and check recent changes (`git log -n 5 --oneline`).
3. Identify the root cause — do not apply speculative patches or silence errors.
4. Plan the smallest safe fix without introducing unrelated refactors.
5. Implement the fix following `.agents/rules/02-code-quality-naming.md` and `01-core-engineering.md`.
6. Add or update a regression test once the test framework is configured.
7. Run `.agents/workflows/run-quality-checks.md` and verify the original bug no longer reproduces.
8. Update `docs/27-known-issues.md` and `CHANGELOG.md` if applicable.
