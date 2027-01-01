# 11. Authentication and authorization

The owner signs in at `/admin/login`. There is no public registration. Provision through [the terminal procedure](34-operations.md). Passwords use Argon2id. TOTP seeds are encrypted using JWE with a separately managed key. The last used time step and consumed recovery codes are updated transactionally. One optional user-verified passkey can be registered with a single-use two-minute challenge. Login creates a fresh 256-bit opaque token. Only its hash is stored. Sessions expire after 30 minutes and are invalidated on logout or owner revision change.

All workspace pages and admin mutations require an active owner. Protected writes recheck credentials and ownership in the transaction. Publish, unpublish, delete, account security and settings writes require a sign-in within ten minutes. Rate counters are shared in MongoDB. Failed logins return a generic message. The dashboard only shows credential presence and never displays stored authentication material.

## Session strategy

- MongoDB stores the session hash as the document ID. The browser holds the opaque token in a host-only cookie with `HttpOnly`, `Secure` and `SameSite=Strict`.
- **Why not assume JWT by default?** Database-backed sessions allow instant server-side revocation (logout, account disable, compromised device) without complex refresh-token/blocklist machinery. JWT may only be adopted later if stateless multi-service verification becomes necessary (record as an ADR).

## Password Security

- Hash passwords with a modern adaptive algorithm (**Argon2id** recommended, or bcrypt with high cost factor).
- Never store plaintext passwords, never log passwords, and enforce strong minimum lengths.

## Login Protection

- Rate-limit login attempts per IP and per account email.
- Record failed attempts in the activity log. Shared rate buckets expire automatically.
- Return generic failure messages (`"Invalid credentials"`) to prevent account enumeration.

## Role-Based Access Control (RBAC)

Proposed minimal roles:

| Role     | Capabilities                                                                                          |
| -------- | ----------------------------------------------------------------------------------------------------- |
| `owner`  | Full access including admin user management, company settings, publish/archive/delete, and audit logs |
| `editor` | Manage drafts/content (projects, blog, services, media) and publish if permitted                      |
| `viewer` | Read-only dashboard/CRM visibility if needed later                                                    |

## Design notes for future account management

The following are design considerations. Password resets, self-service account recovery and additional roles are outside this release. The current controls are described above.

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
