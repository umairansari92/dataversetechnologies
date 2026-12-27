# Contributing to DataVerse Technologies

Thank you for contributing to the DataVerse Technologies platform. All human contributors and AI agents must follow these guidelines.

## Before You Start

1. Read [AI_RULES.md](./AI_RULES.md) and [AGENTS.md](./AGENTS.md).
2. Check [project-management/STATUS.md](./project-management/STATUS.md) and [docs/24-decisions-log.md](./docs/24-decisions-log.md) for current scope and approved decisions.
3. Follow the naming and readability rules in [.agents/rules/02-code-quality-naming.md](./.agents/rules/02-code-quality-naming.md).

## Branch & Commit Conventions

- **Default branch:** `main` (never force-push or rewrite shared history).
- **Feature branches:** `feat/<short-kebab-description>`
- **Bug fixes:** `fix/<short-kebab-description>`
- **Documentation:** `docs/<short-kebab-description>`
- **Commit format:** Conventional Commits (`feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`, `perf:`).

## Code Standards

- **Strict TypeScript:** Avoid `any`, unchecked assertions, and suppressed compiler errors.
- **Readable naming:** Prefer descriptive domain identifiers (`requestingActor`, `inquiryRecord`, `isPublished`) over cryptic abbreviations.
- **Small focused changes:** Keep pull requests scoped to one feature, fix, or documentation update.
- **No secrets in Git:** Never commit `.env.local`, API keys, tokens, or real client data.
- **No fake production data:** Do not add invented testimonials, statistics, client logos, or placeholder project outcomes.

## Verification Checklist

Before opening a pull request or completing a task, run:

```powershell
npm run typecheck
npm run lint
npm run format:check
npm run build
npm audit
```

## Security & SEO Release Gates

Pull requests affecting authentication, authorization, APIs, uploads, database access, or public routes must satisfy the release gates in [docs/26-acceptance-criteria.md](./docs/26-acceptance-criteria.md), [docs/29-security-verification-matrix.md](./docs/29-security-verification-matrix.md), and [docs/32-seo-technical-audit.md](./docs/32-seo-technical-audit.md).

Update relevant files in `docs/`, `project-management/STATUS.md`, and `CHANGELOG.md` whenever behavior, architecture, or milestones change.

## Pull Requests

Use [.github/pull_request_template.md](./.github/pull_request_template.md) and include:

- What changed and why
- Affected routes, modules, or docs
- Verification commands run and their results
- Screenshots for visual changes
- Security, SEO, or accessibility considerations
