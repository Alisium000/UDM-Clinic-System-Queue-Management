# System Architecture

## Architectural style

The approved application remains a maintainable modular monolith. React communicates with a REST API
through Express modules. PostgreSQL persists authoritative state through Prisma only after models and
migrations are approved.

## Runtime boundaries

- Client: React and Vite, routing, feature UI, API services, authorization-aware presentation.
- API: Express routes, validation, authenticated session context, module services, error handling.
- Domain modules: authentication, registration, directories, services, appointments, queues, check-in,
  urgent cases, notifications, visits, administration, reporting, and audit.
- Realtime: Socket.IO gateway publishing authorized state changes.
- Data: PostgreSQL through Prisma and parameterized database access.

The browser must not enforce authorization as the only protection. Every protected REST request and
realtime subscription is authorized server-side.

## Frontend modules

### Patient portal

Registration, account activation status, service and schedule viewing, appointment booking and history,
virtual walk-in, queue status and estimate, QR pass, notifications, preferences, and personal visit history.

### Clinic personnel portal

Authorized appointment operations, physical walk-in registration, queue controls, QR and manual check-in,
urgent administrative cases, permitted visit records, and assigned notifications.

### Administration portal

Clinic administrators receive account, directory, personnel, service, schedule, capacity, reporting, and
audit capabilities within their authority. Super administrators receive administrator-privilege and
global-setting capabilities without implicit clinic operational access.

### Public interface

The public queue display receives privacy-safe derived queue state and requires no account or registration.

## Backend modules

Feature modules own routes, request validation, authorization checks, service behavior, and data access.
Routes remain thin. Shared infrastructure owns configuration, sessions, audit context, errors, and logging.

## Transaction boundaries

- Registration decisions and account activation occur in one auditable transaction.
- Appointment reservation, status transition, and history write occur consistently.
- Queue join, priority update, call, skip, recall, and completion update live and historical state atomically.
- QR pass consumption and matching check-in occur atomically.
- Permission and privilege changes include audit records in the same authorization boundary.
- Report snapshots use read-approved aggregate data and do not expose patient-level values.

Concurrency-sensitive operations use conditional updates or version checks and database constraints when
implemented.
