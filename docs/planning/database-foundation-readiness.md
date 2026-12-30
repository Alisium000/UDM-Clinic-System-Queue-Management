# Database Foundation and Prisma 8 Readiness

## Scope

This document records the Prisma/PostgreSQL foundation and final local development database setup.
The approved migration is applied; the single-account permission and ownership setup is also
applied and verified. No migration or seed was run as part of that permission setup.

## Repository findings

- Existing modified documentation in `docs/` was preserved.
- The local `server/.env` is configured and ignored; its contents must not be printed or committed.
- The root `.gitignore` ignores `.env`, `.env.*`, and retains `.env.example`.
- No server-level `.gitignore` exists.
- The existing server Prisma configuration uses `prisma.config.ts` and the TypeScript-side `orm` contract.
- The Prisma contract contains the migrated authentication and Patient foundation models.

## Environment protection

`server/.env.example` contains only a safe `DATABASE_URL` placeholder for `udm_clinic_app`. The local
`server/.env` remains ignored and untracked; its contents must not be printed or committed. Both
application runtime and Prisma CLI use `DATABASE_URL`. `server/prisma.config.ts` does not select
`MIGRATION_DATABASE_URL`.

## Verified ignore behavior

The following ignore checks were completed:

- `server/.env` is ignored by `.gitignore`.
- `server/.env.local` and `server/.env.development.local` are ignored.
- `server/.env.example` remains an exception and may be committed.
- `git ls-files --error-unmatch server/.env` confirmed that `server/.env` is not tracked.
- Live checks verified `udm_clinic_app` connects to `udm_clinic_db` on PostgreSQL `18.7`.
- The dedicated migration role used for the already-applied migration is now NOLOGIN; local
  application and Prisma operations use `udm_clinic_app`.
- The approved migration applied all 61 operations and created 12 application tables; its target and
  hash, the applicant-exclusive function, and trigger were verified.
- The approved local setup grants `udm_clinic_app` database CONNECT/CREATE, `public` schema
  USAGE/CREATE, and SELECT/INSERT/UPDATE/DELETE on all 12 application tables.
- The Prisma `ledger_id_seq` has USAGE/SELECT/UPDATE. No public sequences existed at setup time.
- Database and `public` schema owners remain unchanged. The application tables/indexes, trigger
  function, and Prisma metadata schema/tables/sequence are owned by `udm_clinic_app`.
- Default privileges cover future tables and sequences created by `udm_clinic_app` in `public` and
  `prisma`.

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

Read-only live database and Prisma checks are complete. No migration, reset, update, push, or seed
operation was run as part of the permission setup.

## PostgreSQL compatibility

PostgreSQL 18.7 is installed and its service is running. The Prisma configuration explicitly declares
PostgreSQL 18 capabilities, and the configured application role connected successfully. Prisma 8
schema-only verification matched the live schema without modifying it.

## Database role verification

The single-account local development configuration was verified through its configured connection:

- database: `udm_clinic_db`;
- application and Prisma role: `udm_clinic_app`;
- legacy migration role: `udm_clinic_migrator` (NOLOGIN; not selected by runtime or Prisma config);
- PostgreSQL: 18.7;
- database CONNECT/CREATE and `public` USAGE/CREATE: present;
- SELECT/INSERT/UPDATE/DELETE on all 12 application tables: present;
- Prisma sequence USAGE/SELECT/UPDATE: present;
- `udm_clinic_app`: LOGIN, NOSUPERUSER, NOCREATEDB, NOCREATEROLE;
- database owner `postgres` and `public` schema owner `pg_database_owner`: unchanged;
- application objects and Prisma metadata objects: owned by `udm_clinic_app`;
- default table and sequence privileges: configured for objects created by `udm_clinic_app` in
  `public` and `prisma`.

The previously existing `public` schema CREATE grant was inspected and retained; it is appropriate
for the approved single-account local migration workflow. Database CREATE is also granted so Prisma
can create/manage its metadata schema. The SQL script includes guards for the expected database,
owners, role attributes, table inventory, metadata inventory, migration ledger, and trigger function.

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

## Final permission verification

| Objective                       | Status   | Evidence / remaining work                                                                        |
| ------------------------------- | -------- | ------------------------------------------------------------------------------------------------ |
| Single-account local strategy   | COMPLETE | Runtime and Prisma CLI use `udm_clinic_app`; legacy migrator is NOLOGIN.                         |
| Local environment configuration | COMPLETE | Actual connection succeeds; `server/.env` is ignored and untracked.                              |
| Database/schema privileges      | COMPLETE | CONNECT/CREATE and public USAGE/CREATE are effective for the app role.                           |
| Table/sequence privileges       | COMPLETE | DML on all 12 public tables and required Prisma sequence privileges verified.                    |
| Ownership/default privileges    | COMPLETE | Required objects owned by app role; future app-created tables/sequences covered in both schemas. |
| Prisma migration readiness      | COMPLETE | Migration status is up to date; schema-only verification passes without applying migrations.     |
| Phase 05.01 database readiness  | COMPLETE | Connection and migration prerequisites are verified; account seeding remains separately gated.   |

No INSERT/UPDATE/DELETE test was performed against application data. Those rights were verified
through PostgreSQL privilege checks. All 12 application tables still contain zero rows, and both
existing migration-ledger rows/hashes remain unchanged. PD-017/PD-018 still block permission seeding.
