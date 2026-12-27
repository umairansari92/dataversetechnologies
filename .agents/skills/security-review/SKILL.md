---
name: security-review
description: Reviews code changes, APIs, auth flows, file uploads, and configurations for security and privacy vulnerabilities. Use before merging auth/admin/API work or preparing a production release.
---

# Security Review Skill

## Purpose

Identify and remediate security, privacy, and access-control risks early.

## Steps

1. Confirm authorization boundary: assess **only** this repository, local dev, or explicitly authorized staging/test environments. Never attack live third-party or production systems.
2. Review [07-security.md](../../rules/07-security.md), [docs/12-security-policy.md](../../../docs/12-security-policy.md), [docs/29-security-verification-matrix.md](../../../docs/29-security-verification-matrix.md), [docs/30-threat-model.md](../../../docs/30-threat-model.md), and [docs/31-security-testing-plan.md](../../../docs/31-security-testing-plan.md).
3. Think like an attacker: evaluate unauthenticated abuse, IDOR/BOLA, privilege escalation, auth/session bypass, CSRF, XSS, NoSQL/command injection, path traversal, SSRF, open redirects, CORS, misconfiguration, crypto failures, rate-limit bypass, race conditions, business logic abuse, prototype pollution, error leaks, and supply-chain risks (OWASP Top 10:2025 + ASVS 5.0.0 L2 / L3 high-risk).
4. Verify **both** frontend UX validation and independent server-side validation + authorization (`requestingActor`, `requiredPermission`, `authorizedResourceScope`, `isActionAuthorized`).
5. For uploads, verify full-file inspection controls (size limit, extension + MIME + magic bytes, malware scanning, archive bomb checks, quarantine, safe naming, metadata stripping, fail-closed on scanner failure).
6. Run `npm audit` and scan changed files for accidental secrets or `NEXT_PUBLIC_*` leaks (never print secret values).
7. Record every finding using the structured template in `docs/31-security-testing-plan.md` (Finding ID, severity/CVSS, confidence, prerequisites, impact, safe repro, evidence, remediation, regression test, retest result, residual risk).
8. Verify every fix with a test — never mark an issue fixed just because code changed.

## Required Checks

- Clearly distinguish **confirmed vulnerabilities**, **potential weaknesses**, **missing controls**, and **future unbuilt features**.
- Never report a scan or pen-test as passed if it was not executed.

## Deliverables

- Evidence-based security review report with severity classifications, verified fixes or open risks, and next actions.
