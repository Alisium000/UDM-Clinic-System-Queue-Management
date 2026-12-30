# Authentication and Authorization Foundation Milestone

## Status

Proposed implementation milestone. This document does not implement authentication, authorization,
database models, middleware, routes, or frontend integration.

## Milestone objective

Replace fictional browser demo sessions with server-managed identity and enforce role and permission
boundaries before any protected Patient or sensitive identity operation is implemented.

## Account model

- Add an `Account` or integrate with an existing account implementation; the repository contains no
  existing server Account model.
- Store a permanent account UUID, unique login identity, credential metadata or external identity
  subject, lifecycle status, and timestamps.
- Keep password credentials or external identity strategy as an implementation decision requiring
  explicit developer approval.
- Support active, suspended, and recovery states only after approved status values are finalized.
- Represent the Patient relationship as optional and one-to-one in both directions:
  zero or one Patient to one Account, and zero or one Account to one Patient.
- Implement linking and unlinking as explicit, authorized transactions.
- Never infer account linkage from name, mobile number, or university identifier.
- Preserve an Account without a Patient when the approved authentication architecture requires an
  account that is not yet linked to a person.

## Staff actor identity

- Require authentication for every staff mutation.
- Derive `actorAccountId` from the server-authenticated session, never from a browser-supplied ID.
- Represent Clinic Personnel and Clinic Administrator as authorization roles or permission assignments,
  separate from the Patient category model.
- Resolve the actor to an Account and applicable scope before category, identity, verification,
  replacement, reversal, or linking operations.

## Authentication and session management

The implementation should use server-managed, expiring sessions. The exact mechanism requires approval,
but the preferred baseline is an HTTP-only, secure, SameSite cookie containing an opaque session
identifier with server-side session state.

Required controls:

- account and session creation after credential verification;
- session expiration, logout, revocation, and password/reset invalidation;
- secure cookie configuration for HTTPS deployment;
- CSRF protection for cookie-authenticated state-changing requests;
- authentication abuse throttling;
- secrets loaded only from environment variables;
- no credential or session values in logs or browser application state.

Password storage may use a purpose-built password hashing function if password-based authentication is
approved. An external identity provider may be considered only with a separate approved integration
decision.

## Authorization and permissions

- Add authentication middleware that rejects missing or invalid sessions.
- Add authorization middleware for required roles and permissions.
- Enforce clinic operation scope independently of frontend route visibility.
- Allow both Clinic Personnel and Clinic Administrator credential verification only after server-side
  role and permission checks.
- Restrict Patient and identity reads according to the approved sensitive-data matrix.
- Recheck authorization for the target resource at every mutation, not only in the React interface.
- Return stable 401 and 403 responses without exposing sensitive identifiers or internal errors.

## Audit attribution

Add an append-only audit event mechanism or approved existing equivalent for:

- Patient registration;
- category membership and transition changes;
- UniversityIdentity creation and replacement;
- credential verification and reversal;
- Patient/Account linking and unlinking;
- sensitive status or archival changes.

Each event must preserve the authenticated actor, action, target Patient or account UUID, timestamp,
affected values or before/after record references, and reason for reversal or required consequential
changes. Audit mutation endpoints must not permit ordinary updates or deletion.

## Database plan

Required future migrations must add only the approved authentication and authorization entities:

- Account and its lifecycle fields;
- session records if server-side sessions are selected;
- role and permission assignments, or an approved existing equivalent;
- audit event storage;
- the optional unique Account foreign key on Patient or the optional unique Patient foreign key on
  Account, once ownership is approved.

No migration in this milestone may add Patient, category, university identity, or queue models.

## Backend implementation plan

1. Add environment-loaded configuration for authentication secrets and cookie policy.
2. Add database-backed Account lookup and credential verification.
3. Add login, logout, recovery hooks where approved, and session retrieval routes.
4. Add authentication and authorization middleware.
5. Add an audit service that writes actor-attributed events in the same database transactions as protected
   mutations.
6. Replace demo account assumptions in protected UI flows only after server sessions exist.
7. Add server-side tests for anonymous access, wrong role, wrong scope, expired session, revoked session,
   CSRF rejection where applicable, and audit attribution.

## Frontend implementation plan

- Add real session bootstrap and loading/error states.
- Replace `simulatedSession` security assumptions with read-only presentation derived from server
  session state.
- Hide unauthorized controls only as UX feedback; never rely on hiding as authorization.
- Route login, logout, session expiration, and forbidden responses to truthful application states.
- Keep public and applicant queue surfaces separate from authenticated account flows.

## Testing and acceptance criteria

- A missing or invalid session cannot perform protected operations.
- Clinic Personnel and Clinic Administrator permissions are both tested where their approved operations
  overlap.
- An unauthorized browser-supplied actor ID cannot alter audit attribution.
- Session expiry, logout, revocation, and CSRF behavior are verified.
- Audit events are written atomically with their protected operations.
- No credentials, secrets, session identifiers, or sensitive audit payloads are written to ordinary logs.
- The Patient database and UI do not depend on demo-session identity.

## Implementation dependencies

- Database foundation and `DATABASE_URL` verification.
- Developer approval of password-based versus external authentication.
- Developer approval of session, cookie, CSRF, and recovery policy.
- Developer approval of the role and permission matrix.
- Optional account linking rules remain explicitly authorized and separately auditable.

## Recommended implementation order

1. Database foundation and live connection verification.
2. Authentication and Authorization Foundation milestone.
3. Patient Data Model and Patient module, after both milestones are approved.
