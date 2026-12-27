# 08 — Data Flow

## Purpose

Documents how data moves through the planned public website, inquiry pipeline, and private admin CMS. _(Target design — not yet implemented.)_

## 1. Public Content Read Flow (Direct Server-Side Access)

```text
Visitor requests /services, /portfolio (or /projects), or /[slug]
  → Next.js Server Component calls src/server/services/* directly
    (no unnecessary internal HTTP fetch to /api/*)
  → Query enforces status === "published"
  → Generates dynamic SEO metadata & JSON-LD
  → Renders HTML on server (SSG/ISR with cache revalidation on admin publish/update)
  → Delivers fast, crawlable response
```

Draft and archived records **never** enter public queries or sitemap output.

## 2. Public Inquiry & Quote Submission Flow

```text
Visitor submits /contact or /quote form
  → Client-side UX validation (accessibility + instant feedback)
  → POST /api/inquiries
  → Rate limit + honeypot/spam check + Zod server-side validation
  → Persist inquiry record in MongoDB with status = "new"
  → Send notification email to configured business inbox (provider TBD)
  → Return sanitized confirmation response (no internal IDs leaked unnecessarily)
```

## 3. Admin Content Mutation Flow

```text
Admin submits create/edit/publish/archive/reorder action in /admin/**
  → Route Handler verifies HTTP-only session cookie
  → Verifies actor role/permission server-side (isActionAuthorized)
  → Validates payload with Zod
  → Executes database update inside src/server/services/**
  → Writes immutable activity log entry (actor, action, target, timestamp)
  → Revalidates affected Next.js cached paths/tags
  → Returns structured JSON response
```

## 4. Media Upload Flow (Cloudinary — Proposed)

```text
Admin selects file in Media Library
  → Server checks auth + permission + MIME/size allowlist
  → Signed upload to Cloudinary (or server-proxied upload)
  → Store resulting asset metadata (publicId, secureUrl, dimensions, altText) in MongoDB
```
