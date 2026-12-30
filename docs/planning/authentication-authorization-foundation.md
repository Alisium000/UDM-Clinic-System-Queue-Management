# Authentication and Authorization Foundation

## Status and objective

**Foundation implemented; policy decisions remain open.** Server-managed authentication, sessions,
authorization, and Patient foundation behavior are present. The approved additive migration was
applied using the then-dedicated migration role; the 12 application tables and migration ledger were
verified. Local development now uses `udm_clinic_app` for runtime and Prisma CLI operations. The
approved local grants and ownership setup is applied and verified; unresolved institutional and
policy decisions in this proposal remain unresolved.

The follow-up [architecture and decision review](./authentication-architecture-decision-review.md)
adds decision options/consequences and supplemental AUTH-06 through AUTH-09 questions; those
recommendations also remain unapproved.

This plan preserves the three approved top-level roles:

- `PATIENT`
- `CLINIC_PERSONNEL`
- `CLINIC_ADMINISTRATOR`

There is no `SUPER_ADMINISTRATOR`. Patient categories (`STUDENT`, `ADMISSION_APPLICANT`, `FACULTY`,
`UNIVERSITY_EMPLOYEE`) remain separate from roles. An admission applicant does not need an Account;
the limited QR queue form is not account registration.

## Proposed data model

The models below record the design basis for the approved implementation. Contract and additive migration were applied with the approved dedicated migration role. Unresolved
policy decisions remain subject to their stated implementation boundaries.

| Entity                                    | Purpose and proposed relationships                                                                                                                       | Constraints and security considerations                                                                                                                                                                                                                                                                               |
| ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Account`                                 | Durable account UUID, normalized login identity, lifecycle state, and timestamps. Optional link to one Patient, deferred until the Patient model exists. | Login identity uniqueness and lifecycle values require decisions. Never create a Patient or link one by matching names, email, mobile, or university identifier. When Patient exists, use an optional unique Account-side `patientId` FK or equivalent so either side can exist alone and each can link at most once. |
| `PasswordCredential` (conditional)        | One credential record for an Account if local password authentication is approved. Keeps secret verifier material separate from profile and roles.       | Store only an adaptive password hash and its algorithm/version metadata; never reversible passwords. No password policy or identity-provider integration is assumed.                                                                                                                                                  |
| `Role` / fixed role enum                  | Identifies only the three approved roles.                                                                                                                | Do not model patient categories as roles. Do not add a super-admin role. Role assignments do not alone imply unlimited data access.                                                                                                                                                                                   |
| `AccountRole`                             | Joins Account to its assigned top-level role(s); can record assignment status, timestamps, and assigning actor.                                          | Supports either one or multiple roles structurally, while effective assignment behavior is blocked on PD-005. Unique account-role pair; assignments are server-authorized and audited.                                                                                                                                |
| `Permission` and role/assignment mapping  | Represents the approved operation permissions and optional scope assignments for staff.                                                                  | Permission names, templates, service scopes, defaults, and hierarchy remain subject to PD-017 and PD-018. Do not seed invented permissions or grant new authority by UI behavior.                                                                                                                                     |
| `AccountSession`                          | One row per server-managed session, linked to Account. Supports expiration and revocation across requests/process restarts.                              | Generate an opaque cryptographically random token; store only a non-reversible token digest. Record created, expiry, last-use and revoked timestamps. Never store the raw browser token or password.                                                                                                                  |
| `PasswordRecoveryChallenge` (conditional) | Short-lived, single-use recovery challenge if a recovery process is approved.                                                                            | PD-004 blocks the recovery workflow. Store only a challenge digest with expiry/consumption and attempt state. Do not prescribe email, SMS, clinic reset, or identity proofing.                                                                                                                                        |
| `AuditEvent`                              | Append-only record of actor, action, target, time, and required reason for sensitive changes.                                                            | Restrict writes to server code and reads to approved authorization. Never record passwords, raw session/recovery tokens, or unnecessary medical/personal values. No retention period is proposed.                                                                                                                     |

### Account and Patient relationship

Patient identity remains durable and independent. An Account may be unlinked; a Patient may be unlinked;
an admission applicant can receive clinic service without an Account. Once Patient exists, the proposed
optional unique Account-to-Patient foreign key enforces zero-or-one linkage in either direction.
Linking/unlinking is explicit, authorized, transactionally applied, and audited. No heuristic matching
or automatic merge is allowed. The Account model/migration must not wait for, create, or own Patient
identity.

### Authentication and role assignment are distinct

The server first establishes the authenticated Account from a valid session. It then loads the account's
approved role assignments and permission/scope assignments. A Patient role does not derive from
category; staff authority never derives from a patient category. Account role selection, if multi-role is
approved, cannot be supplied as an authorization assertion by the browser.

## Authentication and session design proposal

- Keep the authentication strategy local to this system unless an external identity integration is
  separately approved. No provider is selected by this plan.
- If password authentication is approved, use a maintained adaptive password-hashing implementation,
  not encryption or a fast general-purpose digest. A final library and parameters require dependency
  review and approval before installation.
- Establish centralized server runtime environment loading and validate required auth/session
  configuration at startup; loading `dotenv/config` from the Prisma configuration does not load it in
  the Express process.
- Normalize and validate the login identity server-side. Use generic login failure responses to limit
  account enumeration; do not reveal whether an account exists, is suspended, or has an incorrect
  password.
- Create the session only after successful credential verification and approved account-state checks.
- Prefer an opaque, random session identifier in an HTTP-only cookie and a database-backed server session
  whose stored token is hashed. Never trust a role, account ID, or actor ID from the browser.
- Revalidate account status and session revocation on protected requests. Support expiry, logout,
  administrator/session revocation, and revocation after credential or privilege changes according to
  approved policy.
- Model a session per device/browser. A concurrent-session limit or forced single-session behavior is a
  policy decision; do not silently impose one.
- Configure `Secure`, `SameSite`, cookie path/domain, HTTPS, trusted origins, and credentialed CORS only
  within PD-024's approved local and production secure-context policy.
- For cookie-authenticated mutations, enforce CSRF defenses and validate request origin/referer against
  an explicit allowlist. CORS is not itself CSRF protection.
- Apply a bounded login/recovery abuse control with a store suitable for the eventual deployment
  topology. Return generic errors and avoid logging secrets or full submitted identifiers.
- Recovery, activation, registration, and account suspension/reactivation must follow PD-004 and PD-006.
  Existing preview pages are not their policy or backend contracts.

## Authorization architecture proposal

1. An authentication middleware validates the server-side session and attaches a typed server-derived
   principal (account ID, approved roles, permission assignments, and session ID) to the request.
2. A role guard checks one of the three approved top-level roles where required.
3. Permission/scope checks enforce only approved operations; service/record scope is checked server-side
   at the resource boundary.
4. Ownership checks bind Patient access to the Patient linked to the authenticated Account and reject
   another account's resource IDs. Clinic roles still require their own approved permission/scope.
5. Mutations derive the audit actor from the authenticated principal, never a request-body actor ID.
6. React route and navigation guards may improve UX but are not security controls. Every protected REST
   endpoint and future realtime subscription independently authorizes requests.
7. Apply authorization to account, role, permission, and administrator changes to prevent self-escalation
   and unauthorized assignment of higher privilege. Do not infer the exact Clinic Administrator
   restrictions beyond the approved role responsibilities and PD-018.

## Proposed API and middleware plan

Existing API design documents list proposed auth/account endpoints; none currently exist in Express.
The following remains a proposed operation inventory, not a finalized contract:

| Proposed operation                                 | Access and guard                                                                                                                       |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `POST /api/v1/auth/login`                          | Public; schema validation, abuse throttling, generic errors; establish session only after verification.                                |
| `GET /api/v1/auth/session`                         | Authenticated session; return minimum role/portal context, not credential/session secrets.                                             |
| `POST /api/v1/auth/logout`                         | Authenticated session and CSRF/origin validation; revoke only the current session unless policy says otherwise.                        |
| `POST /api/v1/auth/password/change`                | Authenticated account, CSRF/origin validation, current credential verification, session invalidation policy.                           |
| Recovery initiation/completion                     | Deferred; public rate-limited challenge endpoints only after PD-004 and security approval.                                             |
| Account status, role and permission administration | Authenticated Clinic Administrator plus the approved operation/scope; audit atomically. Route shape and payload remain to be designed. |
| Account-Patient link/unlink                        | Explicit authorized operation, target confirmation, transaction, ownership/conflict checks, and audit; no automatic match.             |

Suggested middleware responsibilities, in order:

- request correlation and safe error mapping;
- body size/schema validation;
- trusted-origin and CSRF checks for cookie-authenticated mutation requests;
- session cookie parsing and server-side session validation;
- account lifecycle and session-revocation check;
- role and permission guard;
- resource ownership and service/scope check;
- transactionally attributed audit for sensitive mutations.

Routes should remain thin, delegating to authentication/account modules and shared session, authorization,
audit, validation, and error utilities as required by repository architecture. API naming and response
contracts should be reconciled with [the existing proposal](../architecture/api-design.md) before
implementation.

## Staff actor identity and audit

For each authenticated staff request, use a server-created principal such as
`request.auth = { accountId, sessionId, roles, permissions }`. This context is the only trusted source
of the staff actor. It must be created after server-side session lookup and permission evaluation;
request payloads must not override it.

Write append-only audit events in the same database transaction as sensitive state changes. Include
actor Account UUID, action, target entity and stable target UUID, UTC event timestamp, and reason where
the workflow requires one. Where a value change needs evidence, capture minimum necessary before/after
state without secrets, raw tokens, or unnecessary sensitive data. Audit reads/mutations themselves are
permission-controlled. Retention and disposal remain subject to PD-022 and institutional policy; no
retention period is set here.

## Phased implementation plan

| Phase                                        | Deliverable                                                                                                                                                                                                                                                                     | Dependencies and exit evidence                                                                                        |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| 0. Decision and contract gate                | Resolve the approvals in the pending-decision register; confirm login identity, credential strategy, role behavior, account lifecycle, permission boundary, session/transport policy, and persistence approach.                                                                 | No schema or endpoint implementation starts while a blocking policy is undecided.                                     |
| 1. Account and authorization data foundation | Add approved Account/credential metadata, role assignments, permission/scope representation, and append-only audit concepts to the Prisma 8 contract. Prepare reviewed migration; preserve no Patient dependency. Establish centralized runtime environment loading/validation. | Contract validation, safe migration review, constraints tests. Patient link FK deferred until Patient exists.         |
| 2. Credential verification and login service | Implement server-side account lookup, normalized login validation, adaptive password verify if approved, generic failures, and safe throttling.                                                                                                                                 | Unit tests for correct/incorrect credentials, unknown account, suspended state, timing/error disclosure, throttling.  |
| 3. Session lifecycle                         | Add opaque token issuance/digest storage, cookie configuration, session lookup, expiry, logout, revocation, and CSRF/origin protections as approved.                                                                                                                            | Integration tests for create/read/expire/revoke, cookie attributes and CSRF.                                          |
| 4. Authorization and account administration  | Add request principal, role/permission/scope middleware, protected account and assignment operations, and change invalidation.                                                                                                                                                  | Tests for anonymous access, wrong role/permission/scope, direct-object ownership, self-escalation, and stale grants.  |
| 5. Staff actor and auditing                  | Add immutable audit writer and atomic attribution for account/permission/credential/session operations.                                                                                                                                                                         | Prove server actor attribution cannot be overridden and audit persists atomically; define no retention period.        |
| 6. Client integration                        | Connect existing login/session flows to API; add session loading, authenticated route UX, logout and truthful error states. Keep development previews explicitly distinct from production auth.                                                                                 | Client/API integration tests and manual keyboard/navigation checks; no frontend-only access is considered sufficient. |
| 7. Security and release verification         | Run focused tests and static checks; review dependency versions, cookie/origin configuration, logs, migration, and environment secrets.                                                                                                                                         | Approval checklist passes; no actual UDM policy or regulatory compliance is claimed without institutional evidence.   |

Phase 4 and Phase 5 may share transactions but should not precede the server identity/session foundation.
Patient CRUD and Patient models are not part of this milestone. Patient-facing access and the optional
one-to-one Patient link are integrated only in the later approved Patient phase.

## Focused test strategy

Automate with the existing server Vitest/Supertest setup after implementation:

- valid login; incorrect/unknown login generic response; password verifier behavior;
- suspended/inactive account denial according to approved lifecycle;
- session creation, lookup, expiry, logout, revocation and concurrent sessions according to policy;
- unauthenticated, wrong-role, wrong-permission, and wrong-scope API requests;
- Patient ownership and cross-account ID substitution;
- role assignment and administrator self-escalation denial;
- CSRF/origin enforcement and session cookie attributes where cookie sessions are selected;
- throttling and recovery generic responses where recovery is approved;
- actor attribution sourced from session rather than browser input;
- audit persistence/atomicity and omission of credentials/tokens from logs;
- explicit Account/Patient link constraints, no automatic linking, and conflict behavior after Patient
  model exists.

Manually verify approved secure-context configuration in local development and HTTPS deployment,
production account-access copy/routes, browser cookie behavior, logout, expired sessions, and accessible
error/loading states. Browser automation is not currently configured.

## Pending decision register

| Decision | Question and recommended direction                                                                                                                                                                                                                                         | Approval needed                                                                        | Blocks                                                                     |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| PD-004   | Which account recovery process is authorized? Prefer a verified, auditable, rate-limited challenge only after the institution approves identity proofing/channel; do not select email, SMS, or staff reset now.                                                            | Developer security approval and institutional confirmation                             | Recovery routes and recovery UI integration.                               |
| PD-005   | Can an Account hold multiple simultaneous top-level roles? Recommend a join-table capable design; defer role assignment and portal-selection behavior until the allowed combination rule is approved.                                                                      | Developer/product approval; institutional confirmation if role policy is institutional | AccountRole constraints and post-login routing.                            |
| PD-006   | What account registration, activation, suspension, reactivation, and status transitions apply? Keep registration/account lifecycle distinct; do not activate based on self-asserted identity.                                                                              | Developer/product and institutional approval                                           | Account lifecycle schema, login eligibility, administration operations.    |
| PD-017   | Which default permissions/templates apply to physicians, dentists, nurses, assistants, and custom profiles? Preserve configurable assignments but do not seed or infer permissions from titles.                                                                            | Developer and institutional confirmation                                               | Permission seed data, staff templates and authorization matrix.            |
| PD-018   | What exact administrative permissions/scope boundaries apply? Preserve one Clinic Administrator role, least privilege, server checks and audit; do not add super-admin or imply unrestricted access.                                                                       | Developer and institutional approval                                                   | Administrator permission seeds and account/role/permission administration. |
| PD-024   | What local and production secure-context, HTTPS, cookie, SameSite, CORS and trusted-origin configuration applies? Recommend HTTPS and explicit restricted origin allowlists in production; do not invent production domains or relax cookie policy silently.               | Developer/infrastructure and security approval; institutional deployment confirmation  | Cookie attributes, CSRF/CORS policy and deployment configuration.          |
| AUTH-01  | Which login identifier is approved (and how does it map to distinct university-identity namespaces)? Recommend a normalized unique Account login key separate from Patient identity, without automatically treating a credential identifier as proof of account ownership. | Developer and institutional confirmation                                               | Account uniqueness, login lookup, registration/activation.                 |
| AUTH-02  | Is local password authentication approved, or is an external identity integration required? Recommend no external provider absent approval; if local credentials are approved, select and review a maintained adaptive hash implementation and policy.                     | Developer and institutional confirmation                                               | Credential schema and login implementation.                                |
| AUTH-03  | What account-independent identity/verification process authorizes creating, linking, and unlinking accounts? Recommend explicit administrator-approved workflow and audit; never automatic matching.                                                                       | Developer and institutional confirmation                                               | Account provisioning and optional Patient-link operation.                  |
| AUTH-04  | What session lifetime, concurrent-session policy, reauthentication, and global-revocation behavior apply? Recommend revocable server-side sessions and revoking affected sessions on credential/privilege change; no fixed time or session limit is assumed.               | Developer security approval; institutional confirmation where policy applies           | Session constraints and account security UX.                               |
| AUTH-05  | What audit-event access, retention and disposal policy applies? Recommend append-only, minimum-necessary events; no retention period is proposed.                                                                                                                          | Developer and institutional/legal confirmation                                         | Audit data lifecycle and privileged audit UI.                              |

## Readiness assessment

### Current implementation status

- Database foundation is verified: the approved 61-operation migration is recorded in
  `udm_clinic_db` on PostgreSQL 18.7, producing 12 application tables. For local development,
  `udm_clinic_app` has database CONNECT/CREATE, `public` schema USAGE/CREATE, and DML privileges on
  all application tables. It owns the application and Prisma metadata objects; appropriate default
  privileges cover future objects it creates. The database and `public` schema owners are unchanged.
- Application runtime and Prisma CLI both select `DATABASE_URL` for `udm_clinic_app`; the legacy
  migration role is NOLOGIN. Database permissions do not replace server-side authentication or
  authorization.
- The temporary development seed is constrained to three `dev.*` accounts and one linked
  `STUDENT` Patient. It does not seed permission definitions or grants.
- Existing React forms and shell components can be reused as presentation, not authentication controls.
- API patterns, security/privacy requirements, roles, and pending decision IDs are documented.

### Policy decisions and operational approvals still required

- Decide local password versus an approved identity integration and the unique login identity.
- Resolve PD-005, PD-006, PD-017, PD-018, PD-024 and session/role behavior.
- Supply a reserved development-only Patient mobile number and separately approve running the
  development account seed. PD-017/PD-018 still block permission seeding.

### Requires institutional confirmation

- Recovery proofing/channel and account lifecycle policy (PD-004, PD-006).
- Actual role combinations and staff permission templates/scopes (PD-005, PD-017, PD-018).
- Login identity source, account provisioning/linking process, secure production origins and deployment
  policy (AUTH-01, AUTH-03, PD-024).
- Audit retention/disposal and applicable institutional privacy controls (AUTH-05, PD-022).

### Architectural blockers

- The local database connection, Prisma migration metadata access, table/sequence privileges, and
  schema ownership requirements are ready. No migrations or account seeds were run during the
  permission setup.
- Account seeding still requires the configured development-only Patient mobile number and separate
  approval. Permission seeding remains blocked by PD-017/PD-018.
- Institutional decisions listed above, including production identity, recovery, role assignments,
  permission scope, and retention, remain open and must not be inferred from the development
  implementation.

### Recommended next task

Supply a reserved development-only mobile number and approve the temporary account seed before
running it. Do not implement permission defaults until PD-017 and PD-018 are resolved.
