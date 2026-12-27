---
name: database-change
description: Plans and applies MongoDB Atlas collection, schema, index, or migration changes safely with documentation updates. Use when designing or modifying database schemas or queries.
---

# Database Change Skill

## Purpose

Maintain clean, indexed, safe MongoDB schemas aligned with product requirements.

## Steps

1. Confirm database implementation is approved for the current phase (see `project-management/STATUS.md`).
2. Review [06-database-mongodb.md](../../rules/06-database-mongodb.md) and [docs/09-database-schema.md](../../../docs/09-database-schema.md).
3. Define collection fields, validation rules, `createdAt`/`updatedAt` timestamps, and lifecycle status (`draft` / `published` / `archived`).
4. Identify required unique indexes and query/sort indexes.
5. Plan safe migrations or backfills if modifying existing collections; avoid destructive drops without backups.
6. Ensure queries sanitize user input and prevent operator injection.
7. Update `docs/09-database-schema.md` and `docs/24-decisions-log.md` if architectural.

## Required Checks

- No secrets or real connection strings in code or docs.
- Indexes match real query patterns; pagination is bounded.

## Deliverables

- Schema/index change summary, migration/rollback notes, updated schema doc, and verification output.
