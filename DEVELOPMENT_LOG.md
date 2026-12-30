# Development Log

## Temporary development account preparation

- Refactored development seeding to create only the approved `dev.*` accounts and one linked
  fictional `STUDENT` Patient.
- Added no-overwrite, transactional behavior; complete existing accounts are preserved and only
  missing accounts are created. Incomplete or conflicting seed state stops safely.
- Credentials are generated at seed time, hashed with Argon2id, and written to the ignored local
  handoff file. Password values were removed from the environment example.
- Permission seeding is an explicit blocked command pending PD-017 and PD-018 approval.
- The initial app-role grant proposal was not executed during account-seed preparation.

## Single-account local PostgreSQL setup

- Finalized local development on the non-superuser `udm_clinic_app` account for application
  connections, Prisma CLI/migrations, and approved development seeds. Both runtime and Prisma CLI
  use `DATABASE_URL`; `MIGRATION_DATABASE_URL` is not selected by the Prisma configuration.
- Applied the guarded setup in `server/sql/grant-udm-clinic-app-runtime.sql` after inspecting the
  database/schema owners, role attributes, object owners/ACLs, migration ledger, and exact 12-table
  application inventory.
- Granted database CONNECT/CREATE; `public` schema USAGE/CREATE; SELECT/INSERT/UPDATE/DELETE on all
  12 application tables; and USAGE/SELECT/UPDATE on the Prisma ledger sequence.
- Transferred ownership of the 12 application tables and their indexes, applicant-exclusive
  function, Prisma metadata schema/tables, and ledger sequence to `udm_clinic_app`. Database owner
  `postgres` and `public` schema owner `pg_database_owner` were preserved.
- Configured table and sequence default privileges for future objects created by `udm_clinic_app`
  in `public` and `prisma`. Revoked the legacy migrator's explicit database/public-schema ACL grants
  and set it NOLOGIN; no additional role memberships were granted.
- Verified the live identity, PostgreSQL 18.7, database/schema/table/sequence privileges, default
  ACLs, role attributes, ownership, all 12 zero-row counts, and the unchanged two-entry migration
  ledger. Prisma migration status is up to date and schema-only verification passes.
- No migration or seed was run, and no table/schema definitions or application records/data were
  changed in this setup task. Application authorization and PD-017/PD-018 remain unchanged.
