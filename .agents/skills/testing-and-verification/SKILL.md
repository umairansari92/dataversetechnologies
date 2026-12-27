---
name: testing-and-verification
description: Runs type checking, linting, formatting, build verification, and automated tests for DataVerse Technologies changes. Use before finishing any implementation task or pull request.
---

# Testing & Verification Skill

## Purpose

Guarantee every reported change has been honestly verified against project quality gates.

## Steps

1. Run static and supply-chain checks:
   - `npm run typecheck`
   - `npm run lint`
   - `npm run format:check`
   - `npm audit` (when dependencies or lockfile changed, or during security reviews)
2. Run production build when code, config, routes, or styles changed:
   - `npm run build`
3. Run unit, validation, authorization, integration, and E2E tests once configured in later phases — covering valid, boundary, negative, malicious, and unauthorized cases.
4. For security fixes, run a regression test confirming the vulnerability is no longer reproducible before marking fixed.
5. For UI changes, verify responsive layouts, WCAG 2.2 AA basics, and no console/hydration errors.
6. For failures, diagnose and fix the root cause — never silence errors or disable rules.

## Required Checks

- Exact command results and exit codes recorded.
- Explicitly distinguish **executed** vs. **skipped / not yet configured** checks.

## Deliverables

- Concise verification summary listing every executed command and its result.
