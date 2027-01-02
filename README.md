# DataVerse Technologies

**Innovate. Automate. Accelerate.**  
*Web Development | AI Solutions | Business Automation*

DataVerse Technologies is a founder-led digital solutions company operated by Umair from Pakistan, serving clients internationally. This repository hosts the Next.js platform replacing the preserved legacy static portfolio (`legacy/`).

> The public site and private workspace share one Next.js deployment. The default mode offers demos and manual inquiry drafts. Only published database projects appear in `admin` and `active` modes. Direct inquiry submission requires `active`. Set `DATAVERSE_MODE` only after reviewing the activation steps. See [operations setup](docs/34-operations.md) for migration, owner provisioning and provider requirements. See [project status](./project-management/STATUS.md).

## Current Tech Stack

| Layer | Technology | Status |
|---|---|---|
| Framework | Next.js `16.5.3` (App Router, Turbopack) | Installed |
| UI Runtime | React `19.3.1` | Installed |
| Language | TypeScript `6.0.3` (strict mode) | Installed |
| Styling | Tailwind CSS `4.3.5` (`@tailwindcss/postcss`) | Installed |
| Icons & Utilities | `lucide-react`, `clsx`, `tailwind-merge` | Installed |
| Quality Tooling | ESLint `9`, Prettier `3` (+ Tailwind plugin) | Installed |
| Runtime | Node.js `24` / npm `11` | Tested locally, Node 24 targeted in CI |
| Backend API | Next.js Route Handlers | Contact, owner operations and maintenance |
| Database | MongoDB Atlas | Driver installed, Atlas setup pending |
| Validation | Zod | Strict inquiry and media schemas |
| Media | Cloudinary | Owner-only Sharp reconstruction and signed WebP uploads, setup pending |
| Deployment | Vercel | Release checks configured |

Use Node 24 and a test mongod executable on PATH or via `MONGOD_PATH` for the test runner with native TypeScript imports. Run `npm run verify:release` for security checks, lint, formatting, types, production build and tests. For tests alone, first build with the same site URL and environment, then run `npm test`. GitHub Actions performs the full check for preview and production. Vercel repeats the source scan and dependency audit before building Next.js. Build success does not authorize publication.

## Getting Started

```powershell
# Install dependencies
npm ci --ignore-scripts

# Copy environment template
Copy-Item .env.example .env.local

# Run development server
npm run dev
```

Open `http://localhost:3000`.

## Available Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start Next.js development server |
| `npm run build` | Create production build |
| `npm run start` | Run production server locally |
| `npm run lint` | Run ESLint checks |
| `npm run typecheck` | Run TypeScript compiler check (`tsc --noEmit`) |
| `npm run format` | Format files with Prettier |
| `npm run format:check` | Verify formatting without modifying files |

## Project Structure

```text
DataVerseTechnologies/
├── .agents/               # AI rules, skills, and repeatable workflows
├── .github/               # Pull request and issue templates
├── docs/                  # Product, architecture, design, security, and SEO specs
├── project-management/    # Status, roadmap milestones, backlog, blockers
├── legacy/                # Preserved original static HTML/CSS/JS portfolio
├── src/
│   ├── app/               # Next.js App Router (layout, globals, robots, sitemap)
│   ├── components/ui/     # Reusable UI primitives
│   ├── lib/               # Site configuration and shared helpers
│   └── types/             # Shared TypeScript types
├── AGENTS.md              # AI coding agent entry point
├── AI_RULES.md            # Central AI operating constitution
├── CHANGELOG.md           # Notable project changes
└── CONTRIBUTING.md        # Contribution and PR guidelines
```

## Documentation Entry Points

- **AI Agents:** Start with [AGENTS.md](./AGENTS.md) and [AI_RULES.md](./AI_RULES.md).
- **Overview & Scope:** [docs/00-project-overview.md](./docs/00-project-overview.md) and [docs/03-scope-and-features.md](./docs/03-scope-and-features.md).
- **Architecture & Decisions:** [docs/07-system-architecture.md](./docs/07-system-architecture.md) and [docs/24-decisions-log.md](./docs/24-decisions-log.md).
- **Roadmap:** [docs/04-roadmap.md](./docs/04-roadmap.md) and [project-management/MILESTONES.md](./project-management/MILESTONES.md).
- **Progress:** [project-management/STATUS.md](./project-management/STATUS.md).
- **Contributing:** [CONTRIBUTING.md](./CONTRIBUTING.md).

## License

Private / Proprietary — DataVerse Technologies.
