# 09 — Database Schema (Design Only)

## Purpose
Proposed **MongoDB Atlas** collection design for Phase 7+. **No database models or connections exist yet.**

## Shared Conventions
- All mutable collections include `createdAt` and `updatedAt` timestamps (UTC).
- Content collections use `status`: `"draft" | "published" | "archived"`.
- Prefer soft-archiving over hard deletion for business records and logs.
- All slugs must be URL-safe, lowercase, and uniquely indexed.

## Planned Collections

| Collection | Key Fields | Required Indexes |
|---|---|---|
| `admin_users` | `email`, `passwordHash`, `displayName`, `role`, `isActive`, `lastLoginAt`, `failedLoginCount`, `lockedUntil` | Unique `email` |
| `sessions` | `userId`, `tokenHash`, `expiresAt`, `createdAt`, `userAgent`, `ipHash` | Unique `tokenHash`; TTL index on `expiresAt`; `userId` |
| `projects` | `title`, `slug`, `tagline`, `category`, `industryId`, `projectType`, `projectStatus`, `overview`, `businessProblem`, `proposedSolution`, `features[]`, `ourRole`, `technologies[]`, `architecture`, `challenges`, `actualResults`, `links` (`liveUrl`, `githubUrl`, `demoUrl`, `docsUrl`, `videoUrl`, `linkedInUrl`, `youtubeUrl`, `otherSocialUrls[]`), `coverImageId`, `galleryImageIds[]`, `seo` (`title`, `description`), `isFeatured`, `displayOrder`, `status`, `publishedAt` | Unique `slug`; compound `{ status, displayOrder }`; `{ status, isFeatured }`; `category`; `industryId` |
| `services` | `division` (`web-development` \| `ai-solutions` \| `business-automation`), `title`, `slug`, `summary`, `problemSolved`, `deliverables[]`, `outcomes[]`, `displayOrder`, `seo`, `status` | Unique `slug`; `{ division, displayOrder }` |
| `industries` | `name`, `slug`, `description`, `challenges[]`, `solutions[]`, `displayOrder`, `status` | Unique `slug`; `{ status, displayOrder }` |
| `testimonials` | `clientName`, `roleOrCompany`, `quote`, `projectId?`, `isVerified`, `displayOrder`, `status` | `{ status, displayOrder }` |
| `blog_posts` | `title`, `slug`, `excerpt`, `content`, `category`, `tags[]`, `coverImageId`, `authorName`, `seo`, `status`, `publishedAt` | Unique `slug`; `{ status, publishedAt: -1 }` |
| `inquiries` | `fullName`, `email`, `company?`, `phoneOrWhatsApp?`, `country?`, `serviceInterest`, `budgetRange?`, `timeline?`, `message`, `sourcePage`, `pipelineStatus` (`new` \| `contacted` \| `discovery` \| `proposal_sent` \| `won` \| `lost`), `notes[]`, `followUpDate?`, `statusHistory[]`, `assignedToUserId?` | `{ pipelineStatus, createdAt: -1 }`; `followUpDate`; `email` |
| `media_assets` | `cloudinaryPublicId`, `secureUrl`, `format`, `width`, `height`, `sizeBytes`, `altText`, `folder`, `uploadedByUserId` | Unique `cloudinaryPublicId`; `folder`; `createdAt: -1` |
| `company_settings` | Singleton key (`"default"`), `companyName`, `tagline`, `publicEmail`, `publicPhone`, `socialLinks`, `defaultSeo`, `analyticsId?` | Unique `key` |
| `activity_logs` | `actorUserId`, `actorEmail`, `action`, `targetType`, `targetId`, `summary`, `metadata`, `createdAt` | `{ createdAt: -1 }`; `actorUserId`; `{ targetType, targetId }` |

## Data Lifecycle & Retention
- `activity_logs`: append-only; never expose mutation endpoints.
- `inquiries`: define explicit retention/deletion policy before launch (see [12-security-policy.md](./12-security-policy.md)).
- `projects`: only verified projects with `status: "published"` are served publicly.
