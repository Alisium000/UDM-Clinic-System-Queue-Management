# Authentication and Authorization Architecture Inspection

## Status and scope

Read-only inspection for the proposed Authentication and Authorization Foundation milestone. This
report records existing implementation and planning evidence; it does not implement authentication,
authorization, models, migrations, routes, or UI.

## Current implementation

### Client and routing

- The client uses React 19, React Router 7, Vite 8, and JavaScript/JSX. `client/src/App.jsx` routes
  `/login`, `/activate`, `/register`, and `/recover` in all builds. The account and application preview
  routes are development-only.
- Navigation maps the patient preview to appointments, history, requirements and settings; personnel
  preview to check-in, queues, appointments and visit records; and administrator preview to personnel,
  appointments, queues, services, requirements, reports and settings. These are UI mappings only. The
  API does not implement any of those protected operations. Some approved account, announcement, and
  administrative capabilities are not represented as complete backed workflows.
- `LoginPage` uses a fixed list of demo accounts and a timer before choosing the selected local account.
  The password value is not verified or sent to the API; the page explicitly labels any placeholder
  value as accepted.
- `SimulatedSessionProvider` stores only the selected demo account key in browser `sessionStorage`.
  It does not create, validate, expire, or revoke an authenticated server session.
- The patient, personnel, and administrator portal previews use fictional fixtures. The admin personnel
  preview edits local component state and explicitly states that its fictional permissions do not
  enforce access.
- Registration, activation, and recovery forms perform client-side presentation/validation only. Their
  messages explicitly state that no registration request, account activation, or recovery operation
  occurred.
- The preview role selector is development-only. Client route visibility and the local simulated role
  are presentation behavior, not an authorization boundary.

Evidence: [App.jsx](../../client/src/App.jsx), [LoginPage.jsx](../../client/src/pages/account/LoginPage.jsx),
[RegistrationPage.jsx](../../client/src/pages/account/RegistrationPage.jsx),
[ActivationPage.jsx](../../client/src/pages/account/ActivationPage.jsx),
[RecoveryPage.jsx](../../client/src/pages/account/RecoveryPage.jsx),
[simulatedSession.jsx](../../client/src/services/simulatedSession.jsx),
[ApplicationPreview.jsx](../../client/src/pages/ApplicationPreview.jsx),
[AdminPersonnel.jsx](../../client/src/features/admin/AdminPersonnel.jsx).

### Server and API

- Express 5 currently exposes only `GET /api/health`.
- The server disables `X-Powered-By` and limits parsed JSON bodies to 100 KB.
- `dotenv` is installed, but the Express startup path does not load it. `dotenv/config` is imported by
  `prisma.config.ts` only; future auth/session runtime settings need centralized loading and required
  variable validation.
- There are no account, login, session, registration, password, role, permission, patient, or audit
  routes; no authentication or authorization middleware; and no persistent session or account service.
- The sole automated server test covers the health endpoint. No client test runner or browser automation
  dependency is declared.
- The Vite development server proxies `/api` to localhost:3000. The current server does not configure
  CORS, cookies, CSRF controls, security headers, request throttling, or a general error/validation
  layer. These are implementation gaps for future protected endpoints; the current health endpoint
  returns no confidential data.

Evidence: [app.js](../../server/src/app.js), [server.js](../../server/src/server.js),
[app.test.js](../../server/src/app.test.js), [vite.config.js](../../client/vite.config.js).

### Database and dependencies

- The repository declares PostgreSQL and Prisma 8.0.1. Node.js 24.14.1 and npm 11.11.0 were observed
  during this inspection.
- The current Prisma contract contains no application models. `server/prisma.config.ts` loads dotenv
  and defines PostgreSQL 18/driver capabilities. `pg` is installed; `@prisma/client` and dedicated
  authentication, password-hashing, cookie-session, CORS, CSRF, and rate-limit packages are not
  currently dependencies.
- The application does not currently use Prisma or `pg` for runtime persistence. The successful Prisma
  contract generation and earlier live, schema-only verification establish connection/configuration
  readiness, not an implemented authentication data layer.
- `server/.env` is locally configured and ignored. Do not inspect or publish its secret values.
- No application tables are present in the public schema, as confirmed by the preceding read-only live
  database verification.

Evidence: [schema.prisma](../../server/prisma/schema.prisma),
[prisma.config.ts](../../server/prisma.config.ts),
[server/package.json](../../server/package.json),
[database-foundation-readiness.md](./database-foundation-readiness.md).

### Existing architecture and reusable work

- Approved actors are Patient, Clinic Personnel, and Clinic Administrator. Public Queue Viewer is
  unauthenticated and is not a role. Patient category is separate from authorization role.
- Existing React account pages, `PasswordField`, `AccountAccessLayout`, `Alert`, `Button`, and the
  existing router can be retained as presentation components after their submit/session flows are
  connected to real server behavior.
- Existing role navigation and patient/staff/admin preview shells provide presentation references only.
- The REST API design and endpoint contract catalog already describe _proposed_ auth and account
  operations. They are not implemented routes or final endpoint contracts.
- Existing security/privacy requirements call for server-side authorization, secure password hashing,
  server-managed sessions, server-side validation, CSRF protection where applicable, rate limiting,
  restricted CORS, least privilege, and careful audit logging.

Evidence: [actors.md](../actors.md), [navigation.js](../../client/src/config/navigation.js),
[api-design.md](../architecture/api-design.md),
[api-endpoint-contract-audit.md](../architecture/api-endpoint-contract-audit.md),
[privacy.md](../security/privacy.md).

## Security observations

The security review found missing foundations that block future protected functionality. None was
identified as an exploitable vulnerability in the current preview-only implementation. These are
readiness gaps or expected preview behavior, not confirmed vulnerabilities:

| #   | Repository-relative path                          | Lines        | Classification and finding                                                                                                        | Backend attack surface now |
| --- | ------------------------------------------------- | ------------ | --------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| 1   | `client/src/pages/account/LoginPage.jsx`          | 28-49, 141   | Expected preview limitation: demo account selection navigates locally; password is not verified.                                  | No                         |
| 2   | `client/src/services/simulatedSession.jsx`        | 5-27         | Expected preview limitation: browser session storage contains a demo key, not a server session.                                   | No                         |
| 3   | `client/src/layouts/AppShell.jsx`                 | 26-53        | Expected preview limitation: development role switch changes local demo state.                                                    | No                         |
| 4   | `client/src/pages/ApplicationPreview.jsx`         | 177-190, 235 | Expected preview limitation: client-selected role and fictional content; route is dev-only.                                       | No                         |
| 5   | `server/src/app.js`                               | 3-16         | Missing functionality: only health route exists; no protected API or auth middleware.                                             | No                         |
| 6   | `server/prisma/schema.prisma`                     | 1-8          | Missing functionality: no Account, Session, Role, Permission, or Audit models.                                                    | No                         |
| 7   | `server/src/server.js`; `server/prisma.config.ts` | 1-8; 1-18    | Missing runtime configuration: dotenv is loaded by Prisma config, not Express startup. No auth secret is consumed by Express now. | No                         |
| 8   | `server/package.json`                             | 11-25        | Missing functionality: no auth/session/CSRF/rate-limit/security-header dependencies; not a vulnerable-dependency finding.         | No                         |
| 9   | `server/src/app.test.js`                          | 1-17         | Verification gap: health-only test; auth/security acceptance tests are absent.                                                    | No                         |

The app-shell role switch and admin permission templates are mock state and must never be used as
authorization. Account-access routes are registered in production builds even though their actions
remain frontend-only; production copy or preview gating should be decided during client integration.
The current server has no CORS/origin policy, session cookies, CSRF defense, rate limiting, general
request validation, ownership checks, or actor attribution. Cookie/CSRF controls are not currently
reachable through a real authenticated session because none exists.

No auth-specific dependency risk was identified by package inspection. No dependency audit was run, so
this is not a claim that the complete dependency tree has no vulnerabilities. No credential or
sensitive-data logging path was found in the inspected auth/server code; future handlers must preserve
that property.

See [the architecture and decision review](./authentication-architecture-decision-review.md) for
finding classifications, options, approval gates, and implementation sequencing.

## Readiness summary

The UI, database connection, and Prisma contract are usable foundations, but there is no backend
authentication, account persistence, authorization, session handling, or audit actor context. The
Authentication and Authorization Foundation is a prerequisite to implementing protected Patient
operations. Policy decisions listed in
[the implementation plan](./authentication-authorization-foundation.md) must be approved at their
specified boundaries before their affected behavior is finalized.
