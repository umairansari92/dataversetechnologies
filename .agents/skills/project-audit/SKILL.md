---
name: project-audit
description: Audits the DataVerse Technologies repository structure, dependencies, configs, legacy assets, security posture, and documentation drift. Use when starting a major phase, onboarding, or assessing repository health.
---

# Project Audit Skill

## Purpose

Produce an accurate, evidence-based audit of the current repository without making destructive changes.

## Steps

1. Inspect top-level structure, `package.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`, and `git status`.
2. Verify installed runtime and dependency versions (Node.js, Next.js, React, TypeScript, Tailwind CSS).
3. Check `legacy/` status and confirm no unapproved modifications or deletions occurred.
4. Review `src/` for unused files, redundant code, cryptic identifiers, or client/server boundary leaks.
5. Check `.env.example` and scan for accidental hardcoded secrets or exposed credentials.
6. Run `npm run typecheck`, `npm run lint`, and `npm run format:check`.
7. Compare implemented code against `project-management/STATUS.md` and `docs/24-decisions-log.md`.

## Required Checks

- Zero secrets or credentials committed.
- No unapproved dependencies or architecture drift.
- Documentation accurately reflects implemented vs. planned state.

## Deliverables

- Structured audit summary (findings, risks, drift, exact command exit codes, recommended next steps).
