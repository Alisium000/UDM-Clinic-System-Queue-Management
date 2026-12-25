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
