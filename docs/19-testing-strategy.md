# 19 — Testing Strategy

## Public experience regression tests

After a production build run `VERCEL_ENV=production node --test tests/*.test.mjs`. The suite reads the compiled static pages and starts a loopback server on an ephemeral port to check the draft contract. Exercise the three connected examples, both product demos, form review and edit, failure feedback, keyboard focus return, reduced motion, unavailable WebGL and context restoration in a browser. Repeat with the narrowest supported screen and a wide display.

## Purpose

Defines quality gates now and automated testing layers to adopt as application logic expands.

## Current Verification Baseline (Active Now)

- TypeScript strict check: `npm run typecheck` (`tsc --noEmit`)
- Linting: `npm run lint` (`eslint`)
- Formatting: `npm run format:check` (`prettier --check .`)
- Production build: `npm run build` (`next build`)
- Dependency vulnerability scan: `npm audit`

See [31-security-testing-plan.md](./31-security-testing-plan.md) for the authorized OWASP WSTG `v4.2` methodology, continuous 12-step security loop, validation test matrix, and CVSS finding report template.

## Planned Automated Testing Layers (Future Phases)

| Layer                     | Tooling (Proposed)                 | Scope                                                                                         |
| ------------------------- | ---------------------------------- | --------------------------------------------------------------------------------------------- |
| **Unit tests**            | Vitest                             | Zod schemas, slug helpers, status transitions, RBAC decision functions, utilities             |
| **Integration tests**     | Vitest + test DB / mocked services | Route Handlers (`/api/inquiries`, `/api/projects`, `/api/admin/**`), auth/authz enforcement   |
| **E2E tests**             | Playwright                         | Public navigation, contact/quote submission, admin login, create/preview/publish project flow |
| **Security & SEO checks** | Manual + automated checks          | Unauthenticated `/admin` redirects, `401`/`403` responses, `robots.txt`, sitemap, meta tags   |
| **Accessibility checks**  | Lighthouse / axe                   | Contrast, keyboard focus, headings, form labels                                               |

## Key Rules

- Always test negative paths (invalid input, expired session, wrong role, draft hidden publicly).
- Never claim tests passed if they were not run or do not exist yet.
- Fix root causes instead of weakening assertions or disabling rules.
