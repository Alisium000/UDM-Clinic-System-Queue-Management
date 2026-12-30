# Database Foundation and Prisma 8 Readiness

## Scope

This document records preparation findings only. It does not create migrations or application tables.

## Repository findings

- Existing modified documentation in `docs/` was preserved.
- No server `.env` existed before this preparation task.
- The root `.gitignore` ignores `.env`, `.env.*`, and retains `.env.example`.
- No server-level `.gitignore` exists.
- The existing server Prisma configuration uses `prisma.config.ts` and the TypeScript-side `orm` contract.
- The existing schema is a base PostgreSQL contract with no application models.

## Environment protection

`server/.env.example` identifies the intended `udm_clinic_app` / `udm_clinic_db` target with a placeholder
password. The local `server/.env` contains the developer-provided connection secret and remains ignored
and untracked. Its contents must not be printed or committed.

## Verified ignore behavior

The following ignore checks were completed:

- `server/.env` is ignored by `.gitignore`.
- `server/.env.local` and `server/.env.development.local` are ignored.
- `server/.env.example` remains an exception and may be committed.
- `git ls-files --error-unmatch server/.env` confirmed that `server/.env` is not tracked.
- A live connection using the environment loaded by dotenv authenticated as `udm_clinic_app` to
  `udm_clinic_db` and returned PostgreSQL server version `18.7`.
- Read-only privilege checks returned true for database CONNECT and public-schema USAGE and CREATE.
- Read-only schema inspection returned zero public base tables.
- `prisma db verify --schema-only` completed with exit code 0 and outcome `match`.

## Prisma findings

- Node.js: 24.14.1
- npm: 11.11.0
- Prisma CLI and ORM packages: 8.0.1
- Installed PostgreSQL driver package: `pg` 8.23.1
- Prisma configuration: `server/prisma.config.ts`
- PostgreSQL contract capabilities include `postgres18` and `postgresDriver`.

The installed Prisma 8 package family does not provide Prisma 7's `prisma validate` workflow. Its
working offline validation command for this repository is:

```sh
cd server
npx prisma contract emit
```

The command successfully resolved `server/prisma/schema.prisma`, emitted `src/prisma/contract.json` and
`src/prisma/contract.d.ts`, and reported that the contract is valid.

Other read-only workflow commands are available for later use:

```sh
cd server
npx prisma contract print
npx prisma db schema --db '<DATABASE_URL>'
npx prisma db verify --db '<DATABASE_URL>'
```

Read-only live database verification is complete. Migration planning/application, reset, update, and push
operations were not run and remain outside this preparation milestone.

## PostgreSQL compatibility

PostgreSQL 18.7 is installed and its service is running. The Prisma configuration explicitly declares
PostgreSQL 18 capabilities, and the configured application role connected successfully. Prisma 8
schema-only verification matched the live schema without modifying it.

## Database role verification

The dedicated role and database were verified through the configured application connection:

- database: `udm_clinic_db`;
- role: `udm_clinic_app`;
- PostgreSQL: 18.7;
- CONNECT and public-schema USAGE/CREATE permissions: present.

The live session confirmed `current_user`, `current_database()`, and `server_version`. Read-only
privilege checks confirmed CONNECT, public-schema USAGE, and CREATE. No role creation, role reset,
privilege grant, or object modification was performed.

## Read-only verification procedure

The following commands were used for Prisma's read-only configuration/schema checks after the local
connection was configured:

```sh
cd server
npx prisma contract print
npx prisma db verify --schema-only
```

The schema-only command uses the connection from the Prisma configuration and is read-only. The
connection identity, database, server version, grants, and public-table count were queried through the
existing dotenv-loaded local configuration using read-only SQL. Neither the password nor the full
connection URL was printed. Standalone PowerShell commands do not automatically load `server/.env`;
scripts that need it must use dotenv or set the variable without echoing it.

## Readiness assessment

| Objective                        | Status   | Evidence / remaining work                                                                                          |
| -------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------ |
| Dedicated PostgreSQL role        | COMPLETE | Live connection authenticated as `udm_clinic_app`; CONNECT, public USAGE, and CREATE checks passed.                |
| Local environment configuration  | COMPLETE | Actual connection succeeds; `server/.env` is ignored and untracked.                                                |
| Prisma 8 validation workflow     | COMPLETE | Contract emission and read-only live schema verification completed successfully.                                   |
| Authentication prerequisite plan | COMPLETE | Separate implementation-ready milestone is documented; implementation remains pending approval.                    |
| Phase 05.01 readiness            | BLOCKED  | Database foundation is ready; Authentication/Authorization Foundation implementation and approval remain required. |
