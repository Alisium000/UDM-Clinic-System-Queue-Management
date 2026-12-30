# Temporary Development Account Seeding

## Scope and approval boundary

This procedure is for local development only. It creates exactly three accounts:

| Login identifier | Role                   | Patient link                     |
| ---------------- | ---------------------- | -------------------------------- |
| `dev.patient`    | `PATIENT`              | One configured fictional Patient |
| `dev.personnel`  | `CLINIC_PERSONNEL`     | None                             |
| `dev.admin`      | `CLINIC_ADMINISTRATOR` | None                             |

The Patient uses the approved `STUDENT` category and has an activation-history row. The seed does not
create a university identity, permission definitions, or role-permission assignments. PD-017 and
PD-018 remain unresolved; staff authentication does not imply permission-protected access.

## Local configuration and execution

1. Copy `server/.env.demo.local.example` to the ignored `server/.env.demo.local`.
2. Supply a reserved development-only mobile number that satisfies the Patient validator. Do not use
   a real person's contact information. The blank mobile value intentionally blocks the seed until
   configured.
3. Confirm `AUTH_DEMO_MODE=true` and `NODE_ENV` is not `production`.
4. Run `npm run seed:development:validate` to validate configuration without database access.
5. After separate approval to seed and after the app-role DBA grants have been applied, run
   `npm run seed:development`.

Passwords for newly created accounts are generated randomly and hashed with Argon2id. The seed writes
those one-time credentials to `server/.local/development-account-credentials.txt`, which is
gitignored and created exclusively with restrictive file mode where supported, so an existing
handoff cannot be overwritten. Securely transfer and delete that file after use; it must not be
copied into source control or logs.

The seed is transactional. It verifies and preserves any complete existing target accounts, then
creates only missing accounts. It creates the Patient only when `dev.patient` is missing and no
potential duplicate Patient exists. If all records already match the seed contract, it reports a
no-op. Incomplete or mismatched records, conflicting identifiers, or an existing matching Patient
without the target Patient account cause it to stop without changing existing data. If accounts
must be created, a pre-existing credential handoff causes it to stop rather than overwrite that
file. It never resets a password, revokes sessions, or changes an existing role.

## Permission and database boundaries

`npm run seed:permissions` is intentionally blocked until PD-017 and PD-018 have approved a
permission policy. Do not add default staff grants or use a role title to infer permissions.

Local development uses the single PostgreSQL account `udm_clinic_app` for application runtime,
Prisma CLI/migrations, and approved development seeds. It has database CONNECT/CREATE,
`public` schema USAGE/CREATE, SELECT/INSERT/UPDATE/DELETE on the 12 existing application tables, and
the required Prisma sequence privileges. Application and Prisma metadata objects are owned by this
non-superuser account; default privileges cover future tables/sequences it creates in `public` and
`prisma`. The database owner (`postgres`) and `public` schema owner (`pg_database_owner`) were not
changed. The legacy migration role is NOLOGIN.

The setup is recorded in
[`server/sql/grant-udm-clinic-app-runtime.sql`](../server/sql/grant-udm-clinic-app-runtime.sql).
Live privilege checks and Prisma migration-status/schema-only checks passed. No destructive CRUD
test was performed and no account or permission seed was run. PD-017 and PD-018 continue to block
permission seeding; they do not change the database role's permissions or application authorization.
