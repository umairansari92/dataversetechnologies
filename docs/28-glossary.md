# 28 — Glossary

## Purpose

Defines consistent terminology used across DataVerse Technologies documentation, code, and planning.

| Term                             | Meaning                                                                                                                                          |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| **App Router**                   | Next.js routing architecture under `src/app/` supporting Server Components, layouts, Metadata API, and Route Handlers.                           |
| **ADR**                          | Architecture Decision Record — documented entry in `docs/24-decisions-log.md`.                                                                   |
| **Case Study**                   | Detailed public page (`/projects/[slug]`) presenting a verified project's problem, solution, architecture, role, challenges, and actual results. |
| **CMS**                          | Content Management System — private admin modules managing website content dynamically.                                                          |
| **CRM**                          | Customer Relationship Management — admin pipeline tracking inquiries (`New → Contacted → Discovery → Proposal Sent → Won / Lost`).               |
| **Division**                     | One of the three primary business categories: Web Development, AI Solutions, Business Automation.                                                |
| **Draft / Published / Archived** | Standard content lifecycle states; only `published` records appear publicly.                                                                     |
| **ISR**                          | Incremental Static Regeneration — Next.js caching strategy allowing static pages to revalidate after content updates.                            |
| **Legacy Site**                  | Preserved original static HTML/CSS/JS portfolio located in `legacy/`.                                                                            |
| **RBAC**                         | Role-Based Access Control — server-side permission model restricting admin actions by actor role.                                                |
| **Route Handler**                | Server-side HTTP endpoint defined in `src/app/api/**/route.ts`.                                                                                  |
| **Server Component**             | Default React component in Next.js App Router rendered on the server without shipping its code to the browser.                                   |
