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

## Planned Future Additions (Not Yet Created)
```text
src/
├── app/
│   ├── (public)/            # Grouped public website routes
│   ├── (admin)/admin/       # Private noindex admin dashboard routes
│   └── api/                 # Next.js Route Handlers (public + /api/admin/**)
├── components/
│   ├── layout/              # Header, Footer, Navigation
│   ├── sections/            # Reusable marketing sections
│   ├── forms/               # Contact & Quote forms
│   └── admin/               # Admin tables, editors, media picker
├── server/                  # Server-only modules (never imported in client code)
│   ├── db/                  # MongoDB connection & models
│   ├── auth/                # Session & RBAC helpers
│   ├── services/            # Domain logic (projects, inquiries, blog, media)
│   └── validation/          # Zod schemas
└── lib/                     # Pure shared helpers & SEO metadata builders
```

Keep route groups clean and only create folders when their corresponding phase begins.
