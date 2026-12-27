# 06 — Project Structure

## Purpose

Documents the current repository layout and the planned target layout under `src/` as future phases are built.

## Current Structure (Actual)

```text
DataVerseTechnologies/
├── .agents/                 # AI rules (12), skills (8), workflows (5)
├── .github/                 # PR and issue templates
├── docs/                    # Project documentation (00–28)
├── project-management/      # STATUS, TODO, BLOCKERS, MILESTONES, RELEASE_NOTES
├── legacy/                  # Preserved original static HTML/CSS/JS site (do not delete)
├── src/
│   ├── app/
│   │   ├── globals.css      # Tailwind v4 @theme inline brand tokens
│   │   ├── layout.tsx       # Root layout, Manrope + Inter fonts, base metadata
│   │   ├── page.tsx         # Temporary foundation screen
│   │   ├── robots.ts        # Excludes /admin/ and /api/
│   │   └── sitemap.ts       # Baseline XML sitemap
│   ├── components/
│   │   └── ui/
│   │       ├── button.tsx
│   │       └── container.tsx
│   ├── lib/
│   │   ├── site-config.ts   # Brand constants & 3 divisions / 6 services
│   │   └── utils.ts         # cn() class-merging helper
│   └── types/
│       └── index.ts         # Shared domain type barrel (PublishStatus)
├── AGENTS.md
├── AI_RULES.md
├── CHANGELOG.md
├── CONTRIBUTING.md
├── README.md
├── .env.example
├── eslint.config.mjs
├── next.config.ts
├── postcss.config.mjs
└── tsconfig.json
```

## Planned Future Additions (Confirmed Architecture — Not Yet Created)

Route groups `(public)` and `(admin)` organize files logically without appearing in URLs.

```text
src/
├── app/
│   ├── (public)/            # Public website routes (Server Components by default)
│   │   ├── about/
│   │   ├── services/
│   │   ├── portfolio/       # Confirm final slug: /portfolio vs /projects
│   │   ├── contact/
│   │   └── insights/        # Confirm final slug: /insights vs /blog (PEN-006)
│   ├── (admin)/admin/       # Private noindex admin dashboard routes
│   │   ├── dashboard/
│   │   ├── projects/
│   │   ├── inquiries/
│   │   └── settings/
│   └── api/                 # Explicit Route Handler API boundary (route.ts)
│       ├── contact/route.ts
│       ├── projects/route.ts
│       └── auth/route.ts
├── components/
│   ├── ui/                  # Reusable base primitives
│   ├── layout/              # Header, Footer, Navigation
│   ├── public/              # Public marketing sections
│   └── admin/               # Admin tables, editors, media picker
├── features/                # Co-located domain UI & helpers
│   ├── projects/
│   ├── services/
│   ├── inquiries/
│   └── authentication/
├── server/                  # Strictly server-only (never imported in Client Components)
│   ├── database/            # MongoDB Atlas connection & models
│   ├── authentication/      # Session management & password hashing
│   ├── authorization/       # RBAC & permission guards
│   ├── validation/          # Zod schemas (shared contract source)
│   ├── security/            # Rate limiting, CSRF, header & upload helpers
│   └── services/            # Domain business logic
├── lib/                     # Pure shared helpers & SEO metadata builders
├── hooks/                   # Client-side React hooks
└── types/                   # Shared TypeScript types
```

Keep route groups clean and create folders only when their corresponding phase begins. Do not import anything from `src/server/` into Client Components.
