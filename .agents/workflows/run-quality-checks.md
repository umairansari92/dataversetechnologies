# Workflow: Run Quality Checks

Run from the repository root (`d:\My Courses\Web Deveopment\Projects And Assingments\DataVerseTechnologies`):

```powershell
npm run typecheck
npm run lint
npm run format:check
npm run build
```

## Rules

- Record the exact exit status of each command.
- Fix root causes of failures; never disable lint rules or TS checks to bypass errors.
- If a check is intentionally skipped (for example, docs-only change where build is unaffected), state that explicitly.
- Once automated tests are introduced in later phases, run the test suite as part of this workflow.
