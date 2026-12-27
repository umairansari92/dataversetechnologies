# Blockers & Pending Decisions

No hard technical blockers prevent Phase 2 completion. The following owner decisions are required before starting Phases 3–6:

| ID      | Decision Needed                                                                                                         | Impact                                                          | Target Phase      |
| ------- | ----------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- | ----------------- |
| PEN-001 | Final production domain (`dataversetechnologies.vercel.app` vs. custom domain)                                          | Canonical URLs, sitemap, `NEXT_PUBLIC_SITE_URL`, Search Console | Phase 4 / 11 / 12 |
| PEN-002 | Retention policy and removal timeline for `legacy/`                                                                     | Repository cleanup and asset migration                          | Phase 5 / 12      |
| PEN-003 | Curated list of verified existing projects to publish (_CVify Pro_, _Edu Liaquatabad_, _LifeSync Hub_, _Nikhaar_, etc.) | Portfolio & Case Study accuracy                                 | Phase 5           |
| PEN-004 | Whether to retain legacy integrations (GA4 `G-0K5EEQB813`, Tawk.to, HubSpot)                                            | Privacy policy, performance, script strategy                    | Phase 4 / 6       |
| PEN-005 | Official public business email, phone/WhatsApp, and social links                                                        | Header/footer/contact/legal pages                               | Phase 4 / 6       |
| PEN-006 | URL slugs (`/insights` vs. `/blog`, `/portfolio` vs. `/projects`) and email notification provider                       | Routing & contact notifications                                 | Phase 5 / 6       |

_(Resolved: `ADR-005` confirms single Next.js App Router full-stack application with separated frontend/backend folders and server-only modules.)_
