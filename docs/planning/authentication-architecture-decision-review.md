# Authentication Foundation: Architecture and Decision Review

## Status

Architecture and decision review only. Recommendations below are not adopted policies or final API,
schema, permission, or security configuration. No application code, Prisma contract, database object,
or migration is changed by this review.

## Proposed architecture

### Identity and credentials

- `Account` is a durable system login identity with a UUID, a normalized unique login key, lifecycle
  state, and timestamps. The login key is not the Patient UUID, Patient category, or a claim that a
  person has been institutionally verified.
- `PasswordCredential` is conditional on approval of local password authentication. It is one-to-one
  with Account and stores an adaptive password verifier and version/parameter metadata only, never a
  recoverable password.
- Registration/provisioning state is separate from Account status. Do not create active accounts from
  client-side submissions or automatically infer identity/linkage.
- Authentication resolves an Account and checks the approved status before creating a session.
  Unknown-account, bad-password, and disallowed-status failures should not disclose which condition
  occurred.

### Roles and permissions

The system has exactly three top-level roles: `PATIENT`, `CLINIC_PERSONNEL`, and
`CLINIC_ADMINISTRATOR`. There is no super-administrator. Patient categories are not roles and must
never grant a staff permission.

- A fixed `Role` enum/table represents only those roles.
- `AccountRole` joins an Account to an approved role assignment. Its cardinality and effective-role
  behavior depend on PD-005.
- `Permission` plus `RolePermission` (or an approved assignment structure) expresses server-enforced
  operations and optional scopes. PD-017 and PD-018 must define the permission vocabulary, templates,
  scope rules, and administrator boundaries before permission grants are seeded.
- Job titles such as physician, dentist, nurse, assistant, and custom profile names do not imply any
  permissions by themselves.
- The Clinic Administrator retains the approved clinic/system administration responsibilities, but
  does not gain unrestricted confidential-record access by virtue of the role name.

### Sessions and request authorization

Recommended technical direction: issue an opaque cryptographically random session token after
credential validation, send it in an HTTP-only cookie, and store only its digest in an
`AccountSession` row. A session row belongs to one Account and records creation, expiry, last use, and
revocation. This supports logout, expiry, status checks, and revocation after credential/role changes.
Cookie attributes, local HTTP behavior, production HTTPS, trusted origins, and CSRF policy remain
subject to PD-024. No duration, concurrent-session limit, or reauthentication period is selected.

On each protected request, server middleware loads the session and current account/role/permission
state, then attaches a server-derived principal. Route guards enforce authentication, required role,
approved permission/scope, and resource ownership. Patient ownership comes from the explicit
Account-to-Patient link, not a browser-supplied patient ID. Frontend route hiding is UX only; the API
must enforce each boundary independently.

### Staff actor and auditability

The authenticated principal's Account UUID is the staff actor. Never accept an actor ID from the
browser as authority. Do not invent staff titles or a separate staff identity until a requirement calls
for one.

An append-only `AuditEvent` should record actor Account, action, target type/UUID, timestamp, and
required reason. Write audit and protected state changes atomically where they share a transaction.
Exclude passwords, raw session/recovery tokens, and unnecessary personal/medical data. No retention
period is selected; retention/disposal remains subject to PD-022 and institutional policy.

### Proposed entity relationships

| Entity                                            | Proposed cardinality / constraints                                                                                                         | Decision dependency                        |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------ |
| `Account`                                         | Durable UUID; optional one-to-one link to Patient added only when Patient exists.                                                          | Login key and lifecycle: AUTH-01 / PD-006. |
| `PasswordCredential`                              | Zero or one per Account if local passwords are approved.                                                                                   | AUTH-02.                                   |
| `Role`                                            | Exactly the three approved top-level roles.                                                                                                | Role assignment behavior: PD-005.          |
| `AccountRole`                                     | Account has zero or more explicit assignments; active access requires approved role behavior. Enforce a unique Account/Role pair.          | PD-005, PD-006, initial provisioning.      |
| `Permission`, `RolePermission`, scoped assignment | Maps only approved operation and scope grants; no pre-seeded title-based access.                                                           | PD-017, PD-018.                            |
| `AccountSession`                                  | Many sessions may be represented per Account; opaque token digest unique, expiry/revocation stored.                                        | AUTH-04, PD-024.                           |
| `RecoveryChallenge`                               | Conditional, hashed, expiring, single-use challenge.                                                                                       | PD-004.                                    |
| `AuditEvent`                                      | Many immutable events; actor Account FK where an authenticated actor exists.                                                               | AUTH-05 / PD-022.                          |
| Account-to-Patient FK                             | Nullable unique FK on Account to Patient (or equivalent constraint) added after Patient exists. Patient can also exist without an Account. | AUTH-03; later Patient schema approval.    |

Account provisioning and Account-to-Patient linking remain distinct. An Account may exist unlinked, and a
Patient remains a durable identity without an Account. Linking is explicit, authorized, manually
confirmed, unique, transactional, and audited. Never match or merge by similar names, email, mobile, or
university identifier. Admission applicants do not need Accounts; QR queue submission remains separate.

## Decision register

Options and recommendations are for review. Nothing below changes the approved three-role architecture
or silently resolves institutional policy.

### Priority decisions

#### PD-005 — Can one Account hold multiple simultaneous roles?

- **Options and consequences**
  1. One role per Account: simple authorization/routing; a person who legitimately acts in two roles
     needs separate Accounts and duplicated login/session operations.
  2. Multiple active role assignments with combined effective permissions: convenient; increases
     privilege-composition risk and requires explicit conflict/ownership tests.
  3. Multiple assignments with a selected active portal context: separates navigation context, but the
     context must not let the client assert permissions or reduce the need to authorize each operation.
- **Recommendation:** Make assignments explicit and structurally capable of multiple roles, but defer
  assignment eligibility and effective-permission behavior until approved. If a context selector is
  used, it is presentation/context only; the server still evaluates current assignments and grants.
- **User approval:** Required. **Institutional confirmation:** Maybe; required if role combinations are
  institutional policy. **Blocks:** `AccountRole` constraints, role assignment, session context and
  post-login routing.

#### PD-006 — What registration/account lifecycle and status transitions apply?

- **Options and consequences**
  1. Separate registration requests from Accounts; create an Account only after an approved decision.
     Adds workflow states but avoids conflating an unreviewed request with an active login.
  2. Create pending Accounts and activate them after a review/activation challenge. Requires strict
     pending-login denial, secure challenge handling, and clear request/account state transitions.
  3. Self-service immediate activation. Simplifies onboarding but needs an approved proofing mechanism
     and would be unsafe to infer from a self-entered identifier.
- **Recommendation:** Keep registration-request state separate from Account status. Do not permit login
  until the approved provisioning/activation flow explicitly activates the Account. Do not choose state
  names or transitions yet.
- **User approval:** Required. **Institutional confirmation:** Required for activation and suspension
  policy. **Blocks:** Account lifecycle schema, provisioning, login eligibility, suspension/reactivation,
  administrative operations.

#### PD-017 — Which personnel permission templates and defaults apply?

- **Options and consequences**
  1. Fixed templates by job title: easier setup; risks granting access based on title without an approved
     responsibility matrix.
  2. Explicit configurable permission assignments and scopes: supports variation; requires an approved
     permission vocabulary, assignment UX, audit, and review.
  3. One uniform minimal personnel profile: simpler; may not support operational responsibilities and
     still needs approval of the minimal grants.
- **Recommendation:** Store explicit permission assignments and scopes, independent from position/title.
  Do not seed physician/dentist/nurse/assistant/custom templates before the responsible institution
  approves the matrix.
- **User approval:** Required. **Institutional confirmation:** Required. **Blocks:** Permission seeds,
  templates, personnel management, and authorization tests.

#### PD-018 — What Clinic Administrator permissions and scopes apply?

- **Options and consequences**
  1. Broad unrestricted access: simple to implement but conflicts with least privilege and can expose
     confidential records beyond need.
  2. One Clinic Administrator role with explicitly scoped capabilities: preserves approved role
     responsibilities while controlling access; requires an approved matrix and audit.
  3. Narrow configuration-only administrator: reduces exposure but may contradict approved clinic,
     personnel, reports, and system administration responsibilities.
- **Recommendation:** Retain one `CLINIC_ADMINISTRATOR` role and enforce approved operation/scope
  permissions. Do not add `SUPER_ADMINISTRATOR`, presume unrestricted data access, or invent a detailed
  matrix.
- **User approval:** Required. **Institutional confirmation:** Required for real operational/privacy
  scope. **Blocks:** Administrator grants, account/role/permission administration, audit access, and
  sensitive record routes.

#### PD-004 — Which account recovery process is authorized?

- **Options and consequences**
  1. Verified institutional channel: convenient but relies on an institutionally approved channel and
     ownership proof.
  2. Clinic Administrator-assisted reset: enables controlled support but requires identity verification,
     separation of duties, audit, and a policy for administrator compromise.
  3. In-person identity challenge: avoids unapproved delivery channels but requires clinic procedure,
     availability, and auditable evidence handling.
- **Recommendation:** Defer recovery routes and UI behavior until proofing and channel are approved.
  Whichever option is selected should use expiring, single-use, hashed challenges, generic public
  responses, rate limits, and session revocation as approved.
- **User approval:** Required. **Institutional confirmation:** Required. **Blocks:** Recovery model,
  routes, UX, tests, and support workflow.

#### PD-024 — What secure-context, HTTPS, cookie, CORS, and origin policy applies?

- **Options and consequences**
  1. Same-origin deployment: simplest cookie/CORS model; requires deployment to serve client and API on
     one approved origin.
  2. Cross-origin client/API: supports separated hosting; requires a narrow origin allowlist,
     credentialed CORS, CSRF defense, and precise cookie attributes.
  3. Local HTTP exception for development versus HTTPS-only: supports local iteration but must not
     leak relaxed settings into production.
- **Recommendation:** Require HTTPS and restricted trusted origins in production; prefer same-origin
  where deployment permits. Separate local settings explicitly and define `Secure`, `SameSite`,
  domain/path, CSRF, and credentialed CORS together. Do not select actual domains or production values.
- **User approval:** Required. **Institutional confirmation:** Required for hosting/origins and
  production policy. **Blocks:** Session cookie configuration, CSRF/CORS, deployment, and browser tests.

### Additional authentication decisions

#### AUTH-01 — What unique login identity will an Account use?

- **Options and consequences:** University identifier (familiar, but has category-specific namespaces
  and is not by itself proof of ownership); approved institutional email (requires confirmed ownership
  and email availability); or a separate system-issued login name (decouples it from university
  credentials but needs a provisioning/delivery process).
- **Recommendation:** Keep a normalized unique Account login key distinct from Patient identity; do not
  automatically use or link any university identifier. Select the key and its normalization rules only
  after confirmation.
- **User approval:** Required. **Institutional confirmation:** Required for accepted identity source.
  **Blocks:** Account uniqueness, login lookup, provisioning and activation.

#### AUTH-02 — Local passwords or an external identity provider?

- **Options and consequences:** Local password credentials keep the system self-contained but require
  secure hashing, recovery, credential lifecycle, and abuse controls; an institutional identity
  provider avoids local password storage but adds provider integration, availability, and identity
  mapping; a hybrid option adds complexity and account-linking risk.
- **Recommendation:** Do not integrate an external provider without approval. If local passwords are
  approved, select a maintained adaptive password-hashing package only after dependency review; define
  password requirements and reset policy separately.
- **User approval:** Required. **Institutional confirmation:** Required for provider/credential policy.
  **Blocks:** Credential schema, login service, tests, recovery.

#### AUTH-03 — Who may create Accounts and link them to Patient?

- **Options and consequences:** Administrator-provisioned Accounts offer controlled issuance but require
  staff workflow; approved self-service registration requires identity proofing/review; automated
  matching by personal data is explicitly unsafe and not an acceptable option.
- **Recommendation:** Require explicit authorization and manual confirmation for provisioning/linking;
  keep Account and Patient lifecycles independent. Add the optional unique Account-to-Patient FK only
  after Patient exists.
- **User approval:** Required. **Institutional confirmation:** Required for proofing/provisioning.
  **Blocks:** Account activation, patient-account relation and account administration.

#### AUTH-04 — What session duration, concurrency, and revocation behavior applies?

- **Options and consequences:** Single session only limits exposure but disrupts multi-device use;
  multiple sessions improve usability but need per-session revocation and review; fixed versus idle and
  absolute expiry trades usability against exposure.
- **Recommendation:** Use revocable server-side sessions and support multiple session rows technically;
  do not set expiry durations, session limits, or forced reauthentication without approval. Revoke
  sessions on logout and approved credential/privilege changes.
- **User approval:** Required. **Institutional confirmation:** Required if durations are policy.
  **Blocks:** Session constraints, cookie behavior, logout and security tests.

#### AUTH-05 — What audit access, detail, and retention are approved?

- **Options and consequences:** Minimal append-only security/business events reduce data exposure but
  may offer less investigation context; broad request logging creates privacy and secret-leakage risks;
  configurable retention needs an approved schedule and disposal process.
- **Recommendation:** Keep append-only minimum-necessary events, attribute protected mutations to the
  server-derived Account actor, exclude credentials/tokens, restrict audit reads, and set no retention
  period until confirmed.
- **User approval:** Required. **Institutional/legal confirmation:** Required for retention/access.
  **Blocks:** Audit schema, admin audit routes, logging policy and retention controls.

#### AUTH-06 — Which runtime persistence integration will use the verified Prisma 8 setup?

- **Options and consequences:** Adopt a supported Prisma 8 runtime query/client API (requires verifying
  its generated artifacts and adapter); use the existing `pg` driver with parameterized repository
  code (direct and small but ORM conventions/transactions must be explicit); or add a separately
  approved compatible integration. Prisma contract generation alone is not runtime persistence.
- **Recommendation:** Decide and prove one supported runtime path in a no-schema-change spike before
  adding auth models. Do not mix incompatible Prisma client generations or install dependencies before
  approval.
- **User approval:** Required. **Institutional confirmation:** Not normally. **Blocks:** Auth storage,
  transaction boundaries, migrations and test setup.

#### AUTH-07 — How is the first Clinic Administrator and initial role grant safely provisioned?

- **Options and consequences:** A one-time controlled local bootstrap needs a protected operator path
  and cleanup; a reviewed in-person/administrator process needs an initial trusted administrator;
  self-registration for administrator is unsafe and should not be enabled.
- **Recommendation:** Approve a one-time, secret-protected bootstrap or a verified manual provisioning
  process with audit, no persistent bootstrap bypass, and no self-escalation. No bootstrap credentials
  or implementation are proposed here.
- **User approval:** Required. **Institutional confirmation:** Required for who is authorized to appoint
  administrators. **Blocks:** First account/role seed and deployment readiness.

#### AUTH-08 — Must a PATIENT role have an explicit Patient link before patient-owned access?

- **Options and consequences:** Require a linked Patient before granting/using patient-owned APIs (strong
  ownership invariant; requires explicit linking); allow an unlinked PATIENT role (cannot authorize
  Patient-owned records until linkage, adding a pending state); or auto-create/link Patient (contradicts
  independent identity and no-automatic-linking rules).
- **Recommendation:** Allow unlinked Accounts to exist, but require a single explicit Patient link before
  authorizing patient-owned resources; reject heuristic linking/creation.
- **User approval:** Required. **Institutional confirmation:** Required for identity proofing/link policy.
  **Blocks:** AccountRole eligibility, patient self-service access, link flow and ownership tests.

#### AUTH-09 — What failed-login and abuse-control behavior is approved?

- **Options and consequences:** Per-IP throttling is simple but can be evaded across sources and can
  affect shared clinic networks; per-account throttling can be abused to deny service to a victim;
  layered identifier/IP throttling and progressive delays reduce abuse but need safe thresholds and
  operational monitoring.
- **Recommendation:** Use generic credential failures and layered rate limits with a deployment-suitable
  store. Do not permanently lock an account or reveal account existence based on public failures.
- **User approval:** Required for thresholds and lockout behavior. **Institutional confirmation:** Not
  normally, unless the institution has an account-abuse policy. **Blocks:** Login/recovery handlers and
  abuse tests.

## Corrected security findings

The previous severity labels described implementation blockers, not confirmed exploitable
vulnerabilities. In the inspected system, the application has only a public health endpoint, no account
data or protected API operations, and fictional client preview data. Therefore, no exploitable backend
attack surface was identified in these findings. Paths below are repository-relative; lines are
one-based.

| #   | File path                                  | Lines                               | Classification and evidence                                                                                                             | Exploitable backend attack surface now? |
| --- | ------------------------------------------ | ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| 1   | `client/src/pages/account/LoginPage.jsx`   | 28-49, 141                          | Expected preview limitation: demo selection navigates locally; password is not submitted or verified.                                   | No.                                     |
| 2   | `client/src/services/simulatedSession.jsx` | 5-27                                | Expected preview limitation: mutable demo account key in `sessionStorage`, not a server session.                                        | No.                                     |
| 3   | `client/src/layouts/AppShell.jsx`          | 26-53                               | Expected preview limitation: development role switch changes simulated client account.                                                  | No.                                     |
| 4   | `client/src/pages/ApplicationPreview.jsx`  | 177-190, 235                        | Expected preview limitation: client-selected role and fictional content; application preview route is dev-only.                         | No.                                     |
| 5   | `server/src/app.js`                        | 3-16                                | Missing functionality: only `/api/health`; no protected routes or auth middleware to bypass.                                            | No.                                     |
| 6   | `server/prisma/schema.prisma`              | 1-8                                 | Missing functionality: no Account, Session, Role, Permission, or Audit models.                                                          | No.                                     |
| 7   | `server/src/server.js`                     | 1-8; `server/prisma.config.ts` 1-18 | Missing runtime configuration: dotenv is loaded by Prisma config, not Express startup. No auth secret is currently consumed by Express. | No.                                     |
| 8   | `server/package.json`                      | 11-25                               | Missing functionality: auth/session/CSRF/rate-limit/security-header dependencies not declared. Not a vulnerable dependency finding.     | No.                                     |
| 9   | `server/src/app.test.js`                   | 1-17                                | Verification gap: current server test covers health only; security acceptance tests are absent.                                         | No.                                     |

The account-access routes are present in production builds, but their actions remain frontend-only and
application previews are development-only. Their presentation may be misleading if mistaken for real
authentication, but it does not currently expose protected backend data. No dependency audit was run;
this review makes no claim about vulnerabilities in the full dependency tree.

## Dependency-aware implementation sequence

### After project-level implementation approval

1. Confirm that all open decisions affecting the first slice are resolved or explicitly deferred.
2. Choose one supported Prisma 8/runtime persistence path and prove configuration, transaction and test
   behavior without schema changes.
3. Add centralized Express environment loading and required-variable validation; add shared request
   correlation and safe error handling.
4. Define a reviewed Account/Role/Session/Audit contract and migration plan, constrained to approved
   choices. Do not create Patient records or make Account identity depend on Patient.
5. Implement account credential verification and session management only after AUTH-01/02 and the
   applicable lifecycle/session decisions are approved.
6. Implement authorization middleware and account/role administration after PD-005/006/017/018.
7. Add server-derived actor context and atomic append-only audit to sensitive mutations.
8. Integrate the existing login/session presentation with real API results; preserve preview mode as
   explicitly fictional and test all server guards independently.
9. Complete focused security/integration tests and safe migration review before protected functionality.

Technical configuration loading and a persistence-path proof-of-concept can be implemented after
project-level approval without deciding institutional policy. Account status transitions, login
identity, local password/provider strategy, role combinations, staff templates/scopes, recovery,
production origins/cookies, audit retention, and first-admin appointment must wait for the relevant
user and/or institutional approvals above. Database migration application still requires explicit
implementation approval.

Patient models and Patient CRUD remain a separate Phase 05.01 scope. Only after the Account/actor and
authorization foundation is implemented and verified should the later Patient phase add the optional
unique Account-to-Patient relationship and Patient ownership rules. Applicant QR queue submission remains
unrelated to Accounts and Patient registration.

## Decisions requiring user approval

Please approve or revise the recommendations for:

1. **PD-005:** one versus multiple simultaneous roles and whether a selected portal context is needed.
2. **PD-006:** separate registration/Account lifecycle and the provisioning/activation/suspension flow.
3. **PD-017:** whether to use explicit permission assignments; exact staff templates require institutional
   confirmation.
4. **PD-018:** administrator capability/scope model; exact data access requires institutional
   confirmation.
5. **PD-004:** defer recovery until proofing/channel policy is confirmed.
6. **PD-024:** production HTTPS/trusted-origin baseline and local-development exception.
7. **AUTH-01/AUTH-02:** login identity source and local password versus an approved identity provider.
8. **AUTH-03/AUTH-07/AUTH-08:** provisioning/link proofing, first administrator bootstrap, and Patient
   role/link invariant.
9. **AUTH-04/AUTH-05:** session/revocation policy and audit access/retention.
10. **AUTH-06:** runtime database persistence integration for Prisma 8.
11. **AUTH-09:** failed-login throttling and lockout behavior.

Institutional confirmations identified above remain separate approval gates. No recommendation is
treated as approved until explicitly accepted.
