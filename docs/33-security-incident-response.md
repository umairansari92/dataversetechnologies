# 33 — Security Incident Response

## Purpose

Provides a practical, founder-appropriate incident response, containment, recovery, and post-incident review playbook for **DataVerse Technologies**.

## Incident Severity Levels

| Severity             | Definition                                                                                                  | Initial Response Target                     |
| -------------------- | ----------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| **SEV-1 (Critical)** | Active breach, exposed production credentials, unauthorized admin access, database exposure, malware served | Immediate containment & credential rotation |
| **SEV-2 (High)**     | Confirmed high-risk vulnerability exploitable without auth, repeated brute-force bypass, unexpected outage  | Same-day containment & patch                |
| **SEV-3 (Medium)**   | Non-critical vulnerability, suspicious scanning spike, minor misconfiguration                               | Triage and schedule fix in next release     |
| **SEV-4 (Low)**      | Informational warning, non-exploitable hygiene item                                                         | Track in `docs/27-known-issues.md`          |

## Security Alerting Triggers (Planned — Phases 8–11)

- Repeated failed admin login attempts or account lockouts
- Unexpected role/permission or company settings changes
- Mass exports or unusual spikes in inquiry submissions / `429` responses
- File scan failures, malware detections, or quarantined uploads
- Unexpected `500` error spikes or runtime secret-validation failures

## 6-Step Response Playbook

1. **Detect & Triage:** Verify signal using protected server logs and `activity_logs` (never copy secrets/PII into public tickets or chat).
2. **Contain:** Revoke compromised sessions (`sessions` collection), disable affected admin account, rotate leaked keys/secrets immediately, or roll back Vercel deployment.
3. **Investigate:** Identify entry point, affected records/files, timeframe, and root cause. Preserve tamper-resistant logs as evidence.
4. **Remediate & Recover:** Patch root cause, add regression test, verify fix safely, restore clean data from verified backup if integrity was impacted.
5. **Communicate:** Notify affected parties/clients transparently if real personal or client data was compromised (per applicable privacy obligations).
6. **Post-Incident Review:** Record timeline, root cause, corrective actions, updated threat model (`30-threat-model.md`), and prevention controls.

## Credential & Key Rotation Rule

Removing a leaked secret from source code or Git history **is not sufficient** — treat any exposed key, token, or password as compromised and immediately **revoke and rotate** it at the provider (MongoDB Atlas, Cloudinary, Vercel, email provider).

## Backup Restore Verification Rule

Backups are **not** proven recovery capability until a restore test into a non-production database succeeds and data integrity is verified (see [22-backup-and-recovery.md](./22-backup-and-recovery.md)).
