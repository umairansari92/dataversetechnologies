# 31 — Security Testing Plan

## Purpose

Establishes the authorized **OWASP WSTG v4.2**-aligned testing methodology, continuous security loop, validation test matrix, and finding documentation standard for DataVerse Technologies.

## Authorization Boundary (Mandatory)

Authorized testing is permitted **only** against:

- This DataVerse Technologies repository
- Local development instances (`http://localhost:*`)
- Explicitly controlled test environments
- Staging/preview environments explicitly authorized by the owner

**Prohibited:** Testing public production systems, unrelated domains, third-party infrastructure, or real customer accounts without explicit authorization; destructive testing; data deletion; DoS attacks; credential theft; real data exfiltration. Always use synthetic test accounts and safe proof-of-concept payloads.

## Continuous 12-Step Security Loop

1. Inspect the feature and attack surface.
2. Identify threats and trust boundaries ([30-threat-model.md](./30-threat-model.md)).
3. Review applicable ASVS 5.0.0 requirements ([29-security-verification-matrix.md](./29-security-verification-matrix.md)).
4. Build or update security tests.
5. Perform authorized security testing (WSTG v4.2).
6. Document findings with reproducible evidence.
7. Classify severity (CVSS where appropriate) and business impact.
8. Fix confirmed vulnerabilities within approved scope.
9. Add regression tests.
10. Re-run relevant security tests.
11. Verify the fix introduces no new vulnerability.
12. Record results and residual risk.

> A fix is **verified** only after a test confirms the vulnerability is no longer reproducible — never merely because code changed.

## Vulnerability Test Categories (WSTG v4.2 + Modern Risks)

Test applicable categories for each built feature: Broken Access Control, IDOR/BOLA, Privilege Escalation, Auth Bypass, Session Hijacking/Fixation, CSRF, XSS, SQL/NoSQL Injection, Command Injection, Path Traversal, SSRF, Open Redirects, Insecure CORS, Security Misconfiguration, Sensitive Data Disclosure, Insecure Deserialization, Cryptographic Failures, Weak Password Recovery, Brute Force, Credential Stuffing, Rate-Limit Bypass, Race Conditions, Business Logic Abuse, File Upload Vulnerabilities, Supply-Chain/Dependency Vulnerabilities, Cache Poisoning, HTTP Request Smuggling (where applicable), Prototype Pollution, Improper Error Handling, Insufficient Logging & Alerting.

## Mandatory Validation Test Matrix

Every critical Zod/server schema must be tested for:

- Valid input & realistic international UTF-8/Unicode edge cases
- Missing required fields, `null`, `""`, whitespace-only strings
- Wrong data types & unexpected extra fields (mass-assignment test)
- Boundary lengths, oversized payloads, negative/invalid numeric values
- Malformed dates & invalid URL schemes (`javascript:`, `data:`)
- Cross-field constraint failures & business-logic rule violations
- Malicious strings (XSS/injection payloads) — distinguish **rejection**, **safe storage**, and **context-specific output encoding**
- Invalid file types, mismatched magic bytes, oversized uploads, suspicious archive structures
- Unauthenticated (`401`) and unauthorized (`403`) requests using valid payloads (authorization is separate from validation)

## Severity Classification & Finding Template

Use **CVSS** severity bands: **Critical** (`9.0–10.0`), **High** (`7.0–8.9`), **Medium** (`4.0–6.9`), **Low** (`0.1–3.9`), **Informational**.

Every finding must record:

- Finding ID & vulnerability title
- Affected file, endpoint, or component
- Severity & confidence
- Attack prerequisites & potential business impact
- Safe reproduction steps & evidence (no secrets/PII)
- Recommended remediation & fix applied
- Regression test, retest result, and residual risk

## Current Repository Status (2026-12-27)

Because the public pages, APIs, database, and admin dashboard are not yet built, full dynamic/penetration testing is **not yet applicable**. Only repository-level checks (`npm audit`, secret scan, dangerous-sink scan, static config review) have been executed so far.
