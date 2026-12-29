# UDM Clinic Appointment and Queue Management System

Foundation repository for the Universidad de Manila clinic appointment and queue management system.
This Phase 00 implementation provides the monorepo structure, documentation, development tooling,
health endpoint, and temporary front-end connection screen.

## Requirements

- Node.js 24.14.1 or a compatible Node.js 24 release
- npm 11.11.0 or a compatible npm 11 release
- PostgreSQL 18 with a local development instance
- Prisma 8.0.1 with the PostgreSQL runtime packages

## Structure

- `client/`: React and Vite front-end
- `server/`: Express API and Prisma configuration
- `docs/`: architecture, database, security, design, API, testing, and planning documents
- `tests/`: reserved for future unit, integration, and end-to-end suites
- `.agents/skills/` and `.github/skills/`: preserved external skill directories

## Setup

```powershell
npm install
Copy-Item server\.env.example server\.env
```

Do not commit `server/.env`. Database setup and migrations are intentionally out of scope for Phase 00.

## Development

```powershell
npm run dev
npm run dev:client
npm run dev:server
```

- Front-end: http://localhost:5173
- API: http://localhost:3000
- Health endpoint: http://localhost:5173/api/health (through the Vite proxy)

## Phase 03.01-03.03 Visual Foundation

The frontend now provides a provisional Contemporary Hybrid visual identity, semantic light and dark
design tokens, three-theme preference management, accessible primitive conventions and a development-only
design-system preview.

Start the frontend and open `http://localhost:5173/design-preview` to inspect the visual foundation.
The preview is fictional and uses no real patient information. It is not registered in the production
route and is not linked from production builds.

## Phase 03.04-03.05 Application Shell Preview

Start the frontend and open `http://localhost:5173/app-preview/patient`.
The preview includes a shared application shell, a three-role development-only selector, desktop sidebar,
mobile drawer, account menu, page primitives and reusable component examples.

Development-only role routes:

- `http://localhost:5173/app-preview/patient`
- `http://localhost:5173/app-preview/personnel`
- `http://localhost:5173/app-preview/admin`

These three role routes are lazy-loaded and excluded from production navigation. The role selector does not
implement authentication or authorization. Real route protection and backend permission enforcement
belong to Phase 04 and later functional phases.

## Phase 03.06 Unified Account-Access Interfaces

Production account-access presentations are available at:

- `http://localhost:5173/login`
- `http://localhost:5173/activate`
- `http://localhost:5173/register`
- `http://localhost:5173/recover`

These screens do not authenticate users, create accounts or submit recovery requests. Development-only
fictional review routes are available at:

- `http://localhost:5173/account-preview/login`
- `http://localhost:5173/account-preview/activation`
- `http://localhost:5173/account-preview/registration`
- `http://localhost:5173/account-preview/recovery`
- `http://localhost:5173/account-preview/status?state=pending`
- `http://localhost:5173/account-preview/status?state=inactive`
- `http://localhost:5173/account-preview/status?state=suspended`
- `http://localhost:5173/account-preview/status?state=unavailable`

The identity is UDM-inspired and provisional; no official institutional branding approval or verified
official logo is claimed.

Inter and Plus Jakarta Sans are self-hosted in `client/public/fonts/`. Their SIL Open Font License
notice is stored alongside the WOFF2 assets.

## Unified Login Preview

Open `http://localhost:5173/login` and choose one of three fictional accounts:

- Alex Student / `2026-00001` opens `/app-preview/patient`
- Jordan Reyes / `EMP-001` opens `/app-preview/personnel`
- Morgan Santos / `ADM-001` opens `/app-preview/admin`

Account selection populates the identifier and the login is simulated locally. The password field
is visual-only in this prototype and accepts any value. The selected account is stored in
session storage so account identity survives refreshes while navigating within the portal. Logout
clears the simulated account and returns to `/login`.

Direct preview-route visits use a clearly identified preview fallback. The existing development-only
role switcher remains available only in development and may switch the preview fallback identity.
This is not secure authentication: real login, authorization, password validation and backend-managed
sessions remain future backend work.

## Phase 03.07 Patient Portal and Shared Registration Previews

The development-only patient portal is available at `http://localhost:5173/app-preview/patient`.
It includes overview, appointment management and booking previews, appointment details,
rescheduling and check-in previews, My Queue, virtual walk-in, limited patient-facing visit summaries,
annual medical requirements and verification progress, events and announcements, notifications
and account settings. The patient portal sample represents a fictional UDM student.

The shared on-site registration preview is available at
`http://localhost:5173/clinic-registration-preview`. It demonstrates UDM students and non-student
admission applicants using the public form opened by the shared clinic QR; applicants do not need a
portal account. Each physical visit receives a new UDM-C queue number from the shared daily sequence.
Online appointment references use STU and remain separate from physical queue numbers. The local
preview sequence starts at UDM-C-001 and increments in memory only; it creates no real queue entry
and does not implement persistence or concurrency protection.

Fictional preview routes:

- `/app-preview/patient`
- `/app-preview/patient/appointments`
- `/app-preview/patient/appointments/book`
- `/app-preview/patient/appointments/:reference`
- `/app-preview/patient/appointments/:reference/reschedule`
- `/app-preview/patient/appointments/:reference/check-in`
- `/app-preview/patient/queue`
- `/app-preview/patient/queue/join`
- `/app-preview/patient/history`
- `/app-preview/patient/history/:reference`
- `/app-preview/patient/requirements`
- `/app-preview/patient/events`
- `/app-preview/patient/notifications`
- `/app-preview/patient/settings`
- `/clinic-registration-preview`

These routes do not authenticate users or perform clinic operations. They use fictional records and
clearly marked frontend-only simulated interactions. No personal student QR is represented or
generated. The shared clinic QR entrypoint is represented by the public registration preview route.
Appointment check-in placeholders are specific to an appointment and are not permanent student QR
codes. Patient and shared registration preview routes remain excluded from production route navigation.

Clinic Personnel preview routes:

- `/app-preview/personnel`
- `/app-preview/personnel/appointments`
- `/app-preview/personnel/qr-registration`
- `/app-preview/personnel/queue`
- `/app-preview/personnel/check-in`
- `/app-preview/personnel/check-in/walk-in`
- `/app-preview/personnel/urgent-cases`
- `/app-preview/personnel/visit-records`

The personnel preview refines operational visit, appointment, shared-registration, queue and
check-in workflows with fictional data. It does not create real appointments, visits or queue
entries and does not implement individual QR passes or shared QR generation.

## Clinic Administrator preview

The development-only administrator preview is available at:

- `/app-preview/admin`
- `/app-preview/admin/personnel`
- `/app-preview/admin/appointments`
- `/app-preview/admin/queue`
- `/app-preview/admin/services`
- `/app-preview/admin/requirements`
- `/app-preview/admin/reports`
- `/app-preview/admin/settings`

The administrator modules provide fictional overview, personnel, appointment, queue, service,
requirement, reporting and settings interactions. Permission templates and service, status and
settings changes are session-local preview behavior only. They do not authenticate users, enforce
permissions, persist data, export real reports or modify the Patient or Personnel portals.

## Verification

```powershell
npm run lint
npm run build
npm test --workspace server
```

## Requirements Documentation

Phase 01 requirements planning is approved and frozen. Phase 02.01 consolidates those requirements
in `docs/requirements/`:

- `system-requirements.md`
- `functional-requirements.md`
- `non-functional-requirements.md`
- `business-rules.md`
- `scope-and-limitations.md`

These documents describe approved academic project scope. They do not establish institutional
approval, verified clinic procedures, database schemas, or implemented features.

Phase 02.02 actor and use case documentation is available for review:

- `docs/actors.md`
- `docs/use-case.md`
- `docs/use-case-catalog.md`
- `docs/diagrams/01-system-overview.puml`
- `docs/diagrams/02-patient-portal.puml`
- `docs/diagrams/03-clinic-personnel.puml`
- `docs/diagrams/04-administration-portal.puml`
- `docs/diagrams/05-queue-and-patient-access.puml`

These artifacts remain pending user review and do not mark Phase 02.02 as approved.
The next proposed task after approval is Phase 02.03 — Business Rules and Workflows.

## System and Database Architecture Draft

The coordinated Phase 02.03–02.12 architecture draft is available for review:

- [Architecture status](docs/planning/architecture-status.md)
- [Business rules and workflows](docs/workflows/business-rules-and-workflows.md)
- [Context diagram](docs/diagrams/context/01-clinic-system-context.puml)
- [DFD Level 0](docs/diagrams/dfd/02-data-flow-level-0.puml)
- [DFD Level 1](docs/diagrams/dfd/03-data-flow-level-1.puml)
- [Entity identification](docs/database/entity-identification.md)
- [Logical database design](docs/database/logical-database-design.md)
- [Logical ERD](docs/diagrams/erd/01-logical-clinic-system-erd.puml)
- [Normalization reconciliation](docs/database/normalization.md)
- [Data dictionary](docs/database/data-dictionary.md)
- [System architecture](docs/architecture/system-architecture.md)
- [REST API design](docs/architecture/api-design.md)
- [Realtime architecture](docs/architecture/realtime-architecture.md)
- [Deployment architecture](docs/architecture/deployment-architecture.md)
- [Architecture review](docs/review/architecture-review.md)
- [Architecture approval checklist](docs/review/approval-checklist.md)

## Phase 02 Targeted Audit

- [Master compliance audit](docs/review/master-compliance-audit.md)
- [Workflow completeness audit](docs/workflows/workflow-completeness-audit.md)
- [DFD balancing matrix](docs/diagrams/dfd/dfd-balancing-matrix.md)
- [Concurrency and integrity](docs/architecture/concurrency-and-integrity.md)
- [API endpoint contract audit](docs/architecture/api-endpoint-contract-audit.md)
- [30-scenario architecture audit](docs/review/scenario-audit.md)
- [Integrated traceability](docs/review/integrated-traceability.md)
- [Pending decision review](docs/review/pending-decision-review.md)
- [Final targeted audit report](docs/review/final-audit-report.md)

## Phase 02 Provisional Decision Freeze

The technical direction of PD-001 through PD-024 is approved as the Phase 02 provisional development baseline.
Actual UDM clinic procedures, institutional policies and exact configurable values remain pending approval.
The architecture freeze does not authorize database implementation or the start of Phase 03.

These artifacts document approved academic-project scope. The development-only frontend previews are
fictional demonstrations, not operational functionality. No Prisma models, database tables, migrations,
authentication, persisted queue logic, or clinic-operation API endpoints have been implemented.
