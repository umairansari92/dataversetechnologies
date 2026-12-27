---
trigger: always_on
description: Mandatory meaningful naming, human readability, and code clarity standards across all frontend, backend, database, and test code.
---

# 02 — Code Quality & Meaningful Naming (Mandatory)

## Core Principle

**Human readability and maintainability are more important than writing the shortest possible code.**

Every identifier must clearly communicate its purpose and domain context across frontend components, hooks, utilities, server actions, API Route Handlers, schemas, database models, and tests.

## Avoid Cryptic Identifiers

Do **not** use vague, single-letter, or cryptic abbreviations:

- `a`, `b`, `c`, `d`
- `x`, `y`, `z` (when they have no mathematical or domain meaning)
- `i`, `j`, `k` (when a meaningful loop variable such as `projectIndex` is practical)
- `req`, `res`, `next`
- `data`, `obj`, `item`, `val`, `temp`, `info`
- `u`, `sch`, `t`, `s`, `r`, `e`, `err`
- `auth`, `active`, `valid`, `perm`
- `act`, `tgt`, `lvl`, `p`

## Preferred Replacements

| Avoid    | Prefer                            |
| -------- | --------------------------------- |
| `data`   | `loginFormData`, `inquiryPayload` |
| `obj`    | `userRecord`, `projectRecord`     |
| `val`    | `inputValue`                      |
| `info`   | `documentMetadata`                |
| `u`      | `userAccount`                     |
| `req`    | `request`                         |
| `res`    | `response`                        |
| `next`   | `nextFunction`                    |
| `auth`   | `isAuthenticated`                 |
| `active` | `isActive`                        |
| `valid`  | `isValid`                         |
| `perm`   | `requiredPermission`              |
| `act`    | `requestingActor`                 |
| `tgt`    | `targetUser`                      |
| `lvl`    | `actorRoleLevel`                  |
| `p`      | `requiredPermission`              |

## Function Naming

Function names must clearly communicate an **action and its target**:

- `authenticateUser`
- `createSuperAdmin`
- `disableUserAccount`
- `validateRegistrationData`
- `verifyOtpCode`
- `rotateRefreshToken`
- `generateAuditLogEntry`
- `publishPortfolioProject`

## Boolean Naming

Use clear boolean prefixes (`is`, `has`, `can`, `should`, `requires`):

- `isAuthenticated`
- `isActive`
- `isPublished`
- `hasPermission`
- `requiresVerification`
- `canAccessDashboard`

## Constants

Constants must describe their exact meaning and include units where relevant:

- `MAX_LOGIN_ATTEMPTS`
- `ACCESS_TOKEN_EXPIRY_MS`
- `MAX_DOCUMENT_UPLOAD_SIZE_BYTES`
- `DEFAULT_PROJECTS_PER_PAGE`

## Destructuring

Avoid cryptic aliases:

```ts
// Avoid
const { data: d, error: e } = result;

// Prefer
const { data: responseData, error: requestError } = result;
```

## Security-Sensitive Naming

For authentication, authorization, and permission checks, names must make it immediately clear:

- **Who** is performing the action (`requestingActor`)
- **Which** user or resource is targeted (`targetUser`, `targetProject`)
- **What** role level applies (`actorRoleLevel`)
- **What** permission is required (`requiredPermission`)
- **What** resource scope applies (`authorizedResourceScope`)
- **What** decision was made (`isActionAuthorized`)

## Allowed Exceptions

Do not apply naming rules so rigidly that they break frameworks or clarity:

- Standard mathematical variables (`x`, `y`) when their meaning is clear.
- Framework-required names (`children`, `className`, `generateMetadata`, `useState`, `POST`, `GET`, `params`).
- Universally understood technical acronyms: `API`, `URL`, `HTTP`, `HTTPS`, `JWT`, `OTP`, `ID`, `UUID`, `IP`, `JSON`, `HTML`, `CSS`, `HMAC`, `TTL`, `BFF`, `RBAC`, `SEO`, `CRM`.
- Clear combinations such as `userId`, `projectId`, `requestId`, `clientIpAddress`.
- Avoid obscure abbreviations such as `schId`, `rid`, or bare `ip` when clearer alternatives are practical.

## Review Requirement

Before completing any code change, actively scan added and modified code for cryptic identifiers and improve them without breaking framework compatibility or correctness.
