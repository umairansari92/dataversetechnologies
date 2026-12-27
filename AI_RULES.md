# AI_RULES.md — DataVerse Technologies Operating Constitution

> This file is the central operating constitution for every AI agent working in the DataVerse Technologies repository. Read it together with [AGENTS.md](./AGENTS.md) and the specialized rule files in `.agents/rules/`.

## 1. Mission & Identity Boundaries

DataVerse Technologies is a founder-led digital solutions company operated by **Umair** from Pakistan, serving clients worldwide.

- **Slogan:** _Innovate. Automate. Accelerate._
- **Positioning:** Web Development | AI Solutions | Business Automation
- **Core message:** "We don't just build digital products. We solve business problems through technology."
- **Homepage headline:** "We Build Digital Solutions That Move Businesses Forward."

Agents must **never**:

- Invent a founder surname, team size, employee profiles, client logos, testimonials, awards, revenue, or performance statistics.
- Present DataVerse Technologies as a large software house.
- Introduce standalone Data Analytics or native mobile app development as core services.
- Add new primary service divisions without explicit approval.
- Mark planned or future features as implemented.

See [docs/00-project-overview.md](./docs/00-project-overview.md) and [docs/15-content-and-brand-guidelines.md](./docs/15-content-and-brand-guidelines.md) for the authoritative identity and content standards.

## 2. Core Agent Responsibilities

1. **Understand before editing.** Inspect the relevant code, configs, `package.json`, and documentation before proposing or writing changes.
2. **Follow documented architecture.** Do not silently change the approved stack, folder conventions, or backend approach. Record unresolved choices in [docs/24-decisions-log.md](./docs/24-decisions-log.md).
3. **Avoid bloat.** Do not install unnecessary dependencies, create speculative abstractions, or add duplicate components/utilities when one already exists.
4. **Protect working code and preserved assets.** Never overwrite working code without understanding its purpose. Never delete files or the `legacy/` directory without explicit authorization.
5. **Enforce strict security and privacy.** Never expose secrets, API keys, credentials, session tokens, or private user data in source code, logs, client bundles, Markdown docs, or Git.
6. **Verify honestly.** Never mark work complete without running applicable checks (`typecheck`, `lint`, `format:check`, `build`, tests). Never hide errors or claim an unexecuted check passed.
7. **Keep docs synchronized.** When approved behavior, architecture, or status changes, update the corresponding files in `docs/`, `project-management/`, or `CHANGELOG.md`.
8. **Communicate trade-offs.** Explain significant technical decisions, risks, assumptions, and unresolved questions clearly.

## 3. Mandatory Development Workflow

Follow this sequence for every implementation task:

1. **Understand** the requested task and confirm what is in scope and out of scope.
2. **Inspect** the relevant existing files, dependencies, and current Git status.
3. **Review** applicable documentation (`docs/`), rules (`.agents/rules/`), and skills (`.agents/skills/`).
4. **Identify** dependencies, affected modules, security implications, and possible side effects.
5. **Plan** the minimal clean change required to fulfill the request.
6. **Implement** only the requested scope — avoid drive-by refactors or unrequested features.
7. **Review** the diff for readability, cryptic naming (see `.agents/rules/02-code-quality-naming.md`), dead code, type holes, and security flaws.
8. **Verify** with the relevant checks (`npm run typecheck`, `npm run lint`, `npm run format:check`, `npm run build`, and targeted tests).
9. **Update** relevant documentation and `project-management/STATUS.md` when status or architecture changes.
10. **Report** completed work, changed files, exact verification results, pending decisions, and remaining issues.

## 4. Security-First & SEO Excellence Mandate

Every feature must be designed, built, and verified against authoritative current standards (reviewed **2026-12-27**):

- **Defence-in-Depth & Zero Trust:** Never trust browser input, client-side validation, hidden fields, headers, URL parameters, user-provided IDs, uploaded files, client-side role data, browser storage, or unvalidated third-party responses.
- **Verification Baseline:** Target **OWASP ASVS 5.0.0 Level 2** as the minimum application verification baseline, evaluating **Level 3** controls for admin auth, sessions, privileged operations, account recovery, and sensitive data access. Cover all **OWASP Top 10:2025** categories (`A01`–`A10`) and test using **OWASP WSTG v4.2** methodology.
- **Honesty About Assurance:** Never claim the application is "100% unhackable", "bank-certified", or "more secure than a bank", and never claim formal ASVS compliance without completed verification evidence.
- **Both-Layer Validation:** Every user input requires **both** frontend validation (UX) and independent backend validation + server-side authorization (security boundary).
- **Complete File Inspection:** Every byte of an uploaded file must be inspected/validated (size limits, extension + MIME + magic-byte signature, full malware scanning, quarantine until clean) before trusted use.
- **SEO & Accessibility Excellence:** Follow Google Search Essentials, JavaScript SEO, people-first content, spam policies, Core Web Vitals (`LCP ≤ 2.5s`, `INP ≤ 200ms`, `CLS ≤ 0.1` at p75), and **WCAG 2.2 AA**. Never invent ranking factors or guarantee rankings.

Authoritative standards, threat model, and testing references:

- [docs/29-security-verification-matrix.md](./docs/29-security-verification-matrix.md)
- [docs/30-threat-model.md](./docs/30-threat-model.md)
- [docs/31-security-testing-plan.md](./docs/31-security-testing-plan.md)
- [docs/32-seo-technical-audit.md](./docs/32-seo-technical-audit.md)
- [docs/33-security-incident-response.md](./docs/33-security-incident-response.md)

## 5. Engineering Standards Index

Rather than duplicating every technical rule here, follow the specialized documents:

| Area                                                  | Authoritative Rule / Doc                                                                                                                    |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Core engineering & separation of concerns             | [.agents/rules/01-core-engineering.md](./.agents/rules/01-core-engineering.md)                                                              |
| Meaningful naming & human readability (**mandatory**) | [.agents/rules/02-code-quality-naming.md](./.agents/rules/02-code-quality-naming.md)                                                        |
| Frontend, React 19, Next.js 16 App Router             | [.agents/rules/03-frontend-nextjs.md](./.agents/rules/03-frontend-nextjs.md)                                                                |
| Backend & Route Handlers (Node.js)                    | [.agents/rules/04-backend-nodejs.md](./.agents/rules/04-backend-nodejs.md)                                                                  |
| API contracts, validation & error format              | [.agents/rules/05-api-design.md](./.agents/rules/05-api-design.md)                                                                          |
| MongoDB Atlas schema & data lifecycle                 | [.agents/rules/06-database-mongodb.md](./.agents/rules/06-database-mongodb.md)                                                              |
| Security, auth, cookies, uploads & privacy            | [.agents/rules/07-security.md](./.agents/rules/07-security.md) & [docs/12-security-policy.md](./docs/12-security-policy.md)                 |
| Visual identity & UI/UX standards                     | [.agents/rules/08-ui-ux-design.md](./.agents/rules/08-ui-ux-design.md) & [docs/13-design-system.md](./docs/13-design-system.md)             |
| SEO & accessibility                                   | [.agents/rules/09-seo-accessibility.md](./.agents/rules/09-seo-accessibility.md) & [docs/16-seo-strategy.md](./docs/16-seo-strategy.md)     |
| Testing & verification                                | [.agents/rules/10-testing-quality.md](./.agents/rules/10-testing-quality.md) & [docs/19-testing-strategy.md](./docs/19-testing-strategy.md) |
| Git discipline & documentation sync                   | [.agents/rules/11-git-documentation.md](./.agents/rules/11-git-documentation.md) & [CONTRIBUTING.md](./CONTRIBUTING.md)                     |
| Performance & Core Web Vitals                         | [.agents/rules/12-performance.md](./.agents/rules/12-performance.md) & [docs/18-performance-budget.md](./docs/18-performance-budget.md)     |

## 5. Git & Change Safety

- Always check `git status` and `git diff` before staging.
- Never run destructive Git commands (`git reset --hard`, `git clean -fd`, force-push) without explicit user approval.
- Never stage `.env*` (except `.env.example`), secrets, build artifacts, or unrelated user changes.
- Use Conventional Commits (`feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`).
- Use the actual branch name (currently `main`) and remote (`origin`).

## 6. Escalation & Stop Conditions

Stop and ask the user before proceeding if:

- A requirement conflicts with an approved architecture or business decision.
- A task requires deleting existing files, modifying `legacy/`, or changing the database/auth provider.
- Required environment variables, credentials, or external service approvals are missing.
- A verification check fails in a way outside your task scope.
- Real business information (testimonials, client metrics, contact details, legal text) is needed to complete the task.
