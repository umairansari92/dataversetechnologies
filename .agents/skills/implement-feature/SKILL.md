---
name: implement-feature
description: Plans and implements an approved feature in DataVerse Technologies following project architecture, naming standards, security rules, and verification checks. Use when asked to build a new page, component, or module.
---

# Implement Feature Skill

## Purpose

Deliver scoped, maintainable features that match the approved architecture and design system.

## Steps

1. Confirm the feature is in scope and check `docs/03-scope-and-features.md` and `docs/24-decisions-log.md`.
2. Inspect existing `src/` files, UI primitives (`src/components/ui/`), and helpers (`src/lib/`) to avoid duplication.
3. Read applicable rules in `.agents/rules/` (especially `01`, `02`, `03`, `07`, `08`).
4. Design the minimal clean change (types, Server vs. Client Components, validation, states).
5. Implement only the requested scope using clear, meaningful identifiers.
6. Review your diff for cryptic naming, unused imports, type gaps, and accessibility/SEO basics.
7. Run `npm run typecheck`, `npm run lint`, `npm run format:check`, and `npm run build`.
8. Update `docs/`, `project-management/STATUS.md`, and `CHANGELOG.md` if applicable.

## Required Checks

- All verification commands pass or failures are clearly reported.
- Loading, error, and empty states are handled where applicable.
- No fake business data or unapproved dependencies added.

## Deliverables

- Summary of changes, list of modified/created files, verification results, and any follow-up decisions needed.
