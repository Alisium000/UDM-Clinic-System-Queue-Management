# Project Context

## Current phase

The PostgreSQL 18.7 foundation migration is applied and verified. Local development now uses the
single non-superuser PostgreSQL account `udm_clinic_app` for application runtime, Prisma CLI/
migrations, and approved development seeds. Prisma configuration and application runtime both use
`DATABASE_URL`; the legacy migration role is NOLOGIN.

Temporary development account seeding is implemented but has not been run. It creates only
`dev.patient`, `dev.personnel`, and `dev.admin`, generates Argon2id-backed random passwords, and
requires a developer-supplied reserved mobile number for its fictional STUDENT Patient. Credentials
are written to the ignored `server/.local/` handoff path.

The local database setup is complete: `udm_clinic_app` has database CONNECT/CREATE, schema
USAGE/CREATE, DML privileges on all 12 application tables, and required sequence access. It owns
the application tables/indexes, applicant-exclusive function, Prisma metadata schema/tables/
sequence. Future objects created by this role in `public` and `prisma` receive the matching DML
and sequence privileges. Database ownership remains `postgres`; `public` schema ownership remains
`pg_database_owner`. The guarded setup is recorded in
[`server/sql/grant-udm-clinic-app-runtime.sql`](./server/sql/grant-udm-clinic-app-runtime.sql).

Permission creation and role-permission grants remain blocked by unresolved PD-017/PD-018. No
development accounts or permissions have been seeded.

## Next approval boundary

Provide a reserved development-only Patient mobile number and explicit approval before running
account seeding. Do not seed permissions or run production account workflows without their own
approval.
