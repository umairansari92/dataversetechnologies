# Workflow: Review Code

1. Run `git status` and `git diff` (or compare against `main`) to inspect every changed line.
2. Check scope: confirm no unrequested features, stray debug logs, or unrelated edits slipped in.
3. Check naming: verify meaningful identifiers per `.agents/rules/02-code-quality-naming.md` (no cryptic `req`, `res`, `data`, `obj`, `val`, `u`, `p`, `act`, `tgt`).
4. Check types & errors: no `any`, unsafe assertions, `@ts-ignore`, or silent `catch` blocks.
5. Check security: no secrets, missing server-side auth/authz, unsanitized input, or `NEXT_PUBLIC_*` leaks.
6. Check architecture: Server vs. Client Components, thin Route Handlers, no duplicate helpers.
7. Check UI/SEO/A11y if frontend files changed: brand tokens, contrast, headings, `alt` text, metadata.
8. Summarize findings by severity and confirm required checks passed.
