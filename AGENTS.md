<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

---

# DataVerse Technologies — Agent Entry Point

Before planning or editing any file in this repository, read:

1. **[AI_RULES.md](./AI_RULES.md)** — central operating constitution for AI agents.
2. **[project-management/STATUS.md](./project-management/STATUS.md)** — current phase, implemented vs. planned scope, and open decisions.
3. **Relevant rules in `.agents/rules/`** — do not assume every file is auto-loaded; open the ones matching your task:
   - Always apply: `01-core-engineering.md`, `02-code-quality-naming.md`, `07-security.md`
   - Task-specific: `03-frontend-nextjs.md`, `04-backend-nodejs.md`, `05-api-design.md`, `06-database-mongodb.md`, `08-ui-ux-design.md`, `09-seo-accessibility.md`, `10-testing-quality.md`, `11-git-documentation.md`, `12-performance.md`
4. **Relevant runbooks in `.agents/skills/` and `.agents/workflows/`** when performing audits, features, API endpoints, DB changes, security reviews, SEO reviews, testing, or releases.
5. **Authoritative product and architecture specs in `docs/`** (start with `docs/00-project-overview.md`, `docs/24-decisions-log.md`, `docs/29-security-verification-matrix.md`, and `docs/32-seo-technical-audit.md`).

## Quick Project Facts

- **Company:** DataVerse Technologies — *Innovate. Automate. Accelerate.*
- **Positioning:** Web Development | AI Solutions | Business Automation (founder-led by Umair, based in Pakistan, serving international clients).
- **Security & SEO baselines (reviewed 2026-12-27):** OWASP ASVS `5.0.0` (L2 baseline, L3 evaluated for high-risk admin/auth), OWASP Top 10:2025, OWASP WSTG `v4.2`, NIST SP 800-218 (SSDF v1.1), Google Search Essentials / Core Web Vitals, **WCAG 2.2 AA**.
- **Current stack (installed):** Next.js `16.5.3` (App Router), React `19.3.1`, TypeScript `6.0.3` (strict), Tailwind CSS `4.3.5`, Lucide React, ESLint `9`, Prettier `3`, Node.js `22`, npm.
- **Proposed future stack (pending implementation):** Next.js Route Handlers (recommended over separate Express API), MongoDB Atlas, Zod, Cloudinary, opaque HTTP-only cookie sessions, Vercel deployment.
- **Preserved legacy site:** `legacy/` holds the original static HTML/CSS/JS portfolio — **do not delete or modify it without explicit approval.**
- **Verification commands:** `npm run typecheck`, `npm run lint`, `npm run format:check`, `npm run build`, `npm audit`.
