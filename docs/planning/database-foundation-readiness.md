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

`server/.env.example` now identifies the intended `udm_clinic_app` / `udm_clinic_db` target with a
placeholder password. `server/.env` was created locally with the same placeholder and is ignored by Git.

The developer must replace `<LOCAL_PASSWORD>` directly in `server/.env`. Do not send the password in chat,
commit it, or print it in commands or reports.

## Verified ignore behavior

The following ignore checks were completed:

- `server/.env` is ignored by `.gitignore`.
- `server/.env.local` and `server/.env.development.local` are ignored.
- `server/.env.example` remains an exception and may be committed.
- `git ls-files --error-unmatch server/.env` confirmed that `server/.env` is not tracked.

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

Live database commands must not be run until the local password is configured. Migration planning,
application, reset, update, and push operations remain prohibited for this preparation milestone.

## PostgreSQL compatibility

PostgreSQL 18.7 is installed and its service is running. The Prisma configuration explicitly declares
PostgreSQL 18 capabilities, so the package architecture is compatible at the configuration level.
No live PostgreSQL 18.7 compatibility can be marked verified until `udm_clinic_app` successfully connects
through the application's `DATABASE_URL`.

## Database role verification

The dedicated role and database are reported by the developer as:

- database: `udm_clinic_db`;
- role: `udm_clinic_app`;
- PostgreSQL: 18.7;
- CONNECT and public-schema USAGE/CREATE permissions: present.

These facts remain externally reported until a live read-only connection is available. No role creation,
role reset, privilege grant, table inspection using elevated credentials, or object modification was
performed.

## Read-only verification procedure

After replacing `<LOCAL_PASSWORD>` in `server/.env`, run:

```sh
cd server
npx prisma contract print
npx prisma db schema --db "$env:DATABASE_URL"
```

PowerShell does not automatically load `server/.env` for a standalone shell command. Use the
application's dotenv-capable process or export the variable in the current shell. Do not print the
resolved value.

The exact connection can also be read-only tested with `psql`:

```sh
"C:\Program Files\PostgreSQL\18\bin\psql.exe" -h localhost -p 5432 -U udm_clinic_app -d udm_clinic_db -c "select current_user, current_database(), current_setting('server_version');" -w
```

Enter the password only through the local PostgreSQL password mechanism. Do not add it to command history
or source files.

## Readiness assessment

| Objective | Status | Evidence / remaining work |
| --- | --- | --- |
| Dedicated PostgreSQL role | REQUIRES APPROVAL | Developer-created role facts are reported but not live-verified by this task. |
| Local environment configuration | COMPLETE | Placeholder `.env` exists locally and is ignored; developer password entry remains required. |
| Prisma 8 validation workflow | COMPLETE | Prisma 8.0.1 contract emission completed successfully from `server/`. |
| Authentication prerequisite plan | COMPLETE | Separate implementation-ready milestone is documented. |
| Phase 05.01 readiness | BLOCKED | Live database verification and Authentication/Authorization Foundation approval are required. |
