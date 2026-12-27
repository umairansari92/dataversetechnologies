---
trigger: model_decision
description: MongoDB Atlas data modeling, indexing, validation, and lifecycle standards.
---

# 06 — Database & MongoDB Rules

- MongoDB Atlas is the proposed database; do not connect or install drivers until Phase 7 (or explicit approval).
- Use least-privilege database users, restricted IP/network access, TLS in transit, and a single cached connection helper suitable for Next.js serverless/dev hot reloads.
- Include `createdAt` and `updatedAt` timestamps on all mutable collections.
- Enforce unique indexes on natural keys (for example, project `slug`, blog `slug`, admin `email`).
- Add targeted indexes for frequent filter and sort fields (`status`, `isFeatured`, `displayOrder`, `category`, `createdAt`).
- Enforce authorized resource scope inside database queries themselves — never rely on frontend filtering to hide unauthorized records.
- Prevent mass assignment and NoSQL/operator injection: never pass raw request objects to queries/updates, and never interpolate unsanitized user input into `$where`, `$regex`, or operator keys.
- Prefer soft-archiving (`status: "archived"`) over hard deletion for portfolio projects, inquiries, and append-only audit logs.
- Never commit connection strings, credentials, or production dumps to Git.
- Update [docs/09-database-schema.md](../../docs/09-database-schema.md) whenever a collection or index changes.
