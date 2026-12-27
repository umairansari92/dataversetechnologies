# 04 — Project Roadmap

## Purpose

Dependency-aware 12-phase roadmap from initial audit to production launch. No invented dates are included; phases advance upon explicit review and approval.

| Phase        | Name                                        | Status                             | Primary Dependencies         |
| ------------ | ------------------------------------------- | ---------------------------------- | ---------------------------- |
| **Phase 1**  | Repository Audit & Initial Foundation       | Completed locally (pending commit) | None                         |
| **Phase 2**  | Documentation & AI Governance               | In Progress (current)              | Phase 1                      |
| **Phase 3**  | Architecture Review & Approval              | Not Started                        | Phase 2                      |
| **Phase 4**  | Design System & Public Website Shell        | Not Started                        | Phase 3                      |
| **Phase 5**  | Public Services, Portfolio & Case Studies   | Not Started                        | Phase 4                      |
| **Phase 6**  | Contact Forms & Inquiry Submission          | Not Started                        | Phase 4, Phase 5             |
| **Phase 7**  | Database & Backend Foundation               | Not Started                        | Phase 3 (decisions approved) |
| **Phase 8**  | Secure Admin Auth & Authorization           | Not Started                        | Phase 7                      |
| **Phase 9**  | Admin Dashboard & CMS Modules               | Not Started                        | Phase 8                      |
| **Phase 10** | CRM & Inquiry Management                    | Not Started                        | Phase 6, Phase 9             |
| **Phase 11** | SEO, A11y, Performance & Security Hardening | Not Started                        | Phases 5–10                  |
| **Phase 12** | Testing, Deployment & Production Launch     | Not Started                        | Phase 11                     |

## Key Dependency Notes

- **Public site launch option:** Phases 4–6 can launch with verified static/curated content if desired, then seamlessly connect to MongoDB Atlas once Phases 7–9 complete.
- **Database before Admin:** Admin authentication and CMS modules (Phases 8–9) strictly depend on Phase 7 (MongoDB Atlas + Route Handler foundation).
- **Hardening before Launch:** Phase 11 security, SEO, accessibility, and performance audits must pass before Phase 12 production promotion.

Detailed deliverables and exit criteria are tracked in [05-implementation-plan.md](./05-implementation-plan.md) and [../project-management/MILESTONES.md](../project-management/MILESTONES.md).
