# 22 — Backup and Recovery

## Purpose

Defines data protection, backup, and rollback practices for code, database, and media.

## Code & Configuration

- **Source of truth:** Git repository on `origin` (`main` branch, never force-pushed).
- **Environment config:** Document variable names in `.env.example`; store encrypted values securely in Vercel + owner password manager (never in Git).
- **Legacy archive:** `legacy/` remains preserved until migration is verified and owner approves removal.

## Database (MongoDB Atlas — Planned)

- Enable automated daily backups/snapshots on MongoDB Atlas (tier permitting) before launching admin CMS/CRM in production.
- Take a manual export/backup prior to any destructive migration or bulk update.
- Periodically test restoring a snapshot into a non-production database to verify recoverability.

## Media (Cloudinary — Planned)

- Retain original approved project screenshots locally/offline in addition to Cloudinary.
- Prefer archiving references over immediate permanent asset deletion.

## Deployment Rollback

- Vercel keeps immutable previous deployments — roll back instantly from the Vercel dashboard if a production release regresses.
- Ensure database schema changes remain backward-compatible during deploys so rollbacks do not break older code.
