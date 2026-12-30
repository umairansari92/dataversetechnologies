# 11. Authentication and authorization

Private login is not exposed. The session module takes a server identity verifier, rotates a 256-bit opaque token, persists its hash through a store interface, checks an absolute 30-minute lifetime and re-reads the actor’s active state, role and security revision. The host-only cookie is Secure, HttpOnly and SameSite Strict. Revoke on logout. Increment the actor revision on credential or privilege changes. Require a fresh login after any revision change.

Only owners and assigned editors may prepare draft project media. Both the BFF and service call the access check. A real storage adapter must enforce the returned project, actor, role, session revision, expiration and assignment within the write, even if authorization changes during scanning. The current tests use temporary records. No production storage or identity verifier is bound.

## Recommended Session Strategy

- **Preferred approach:** **Opaque database-backed sessions** stored in MongoDB (`sessions` collection) with a hashed token (`tokenHash`) and delivered via an **HTTP-only, `Secure` (production), `SameSite=Lax` cookie**.
- **Why not assume JWT by default?** Database-backed sessions allow instant server-side revocation (logout, account disable, compromised device) without complex refresh-token/blocklist machinery. JWT may only be adopted later if stateless multi-service verification becomes necessary (record as an ADR).

## Password Security

- Hash passwords with a modern adaptive algorithm (**Argon2id** recommended, or bcrypt with high cost factor).
- Never store plaintext passwords, never log passwords, and enforce strong minimum lengths.

## Login Protection

- Rate-limit login attempts per IP and per account email.
- Track `failedLoginCount` and temporary lockouts (`lockedUntil`).
- Return generic failure messages (`"Invalid credentials"`) to prevent account enumeration.

## Role-Based Access Control (RBAC)

Proposed minimal roles:

| Role     | Capabilities                                                                                          |
| -------- | ----------------------------------------------------------------------------------------------------- |
| `owner`  | Full access including admin user management, company settings, publish/archive/delete, and audit logs |
| `editor` | Manage drafts/content (projects, blog, services, media) and publish if permitted                      |
| `viewer` | Read-only dashboard/CRM visibility if needed later                                                    |

## Session Lifecycle, Cookies & MFA Evaluation

- **Opaque server-managed sessions** in MongoDB (`sessions`) with CSPRNG entropy (`≥ 256` bits), storing only a cryptographic hash (`tokenHash`).
- **Cookie flags:** `HttpOnly`, `Secure` (production), `SameSite=Lax` (or `Strict`), explicit expiration (`TTL` index).
- **Rotation & revocation:** Rotate session ID immediately upon login and any privilege/password change. Revoke server-side on logout, password reset, or account disablement.
- **Re-authentication & MFA:** Evaluate multi-factor authentication (TOTP/passkey) with securely hashed recovery codes for admin accounts (`ASVS 5.0.0 L3` consideration). Require re-authentication for sensitive actions (email/password change, role change, deleting records).
- **Account recovery:** Short-lived, single-use hashed reset tokens; constant generic responses to resist enumeration.
- **JWT note:** Do not adopt JWT unless a multi-service stateless requirement is approved via ADR; if adopted, explicitly define algorithm allowlist, `exp`/`aud`/`iss`, key rotation, revocation, and safe storage.

## Enforcement Rules

- Every `/admin/**` page, Server Action, and `/api/admin/**` route handler must verify the session **and** permission server-side (`requestingActor`, `actorRoleLevel`, `requiredPermission`, `authorizedResourceScope`, `isActionAuthorized`).
- Deny by default. Users can never escalate their own role or grant permissions to themselves.
- UI hiding and `robots.txt` are **never** security controls.
- Audit-log every login failure/success, lockout, logout, role change, publish/archive/delete action, and settings update.
