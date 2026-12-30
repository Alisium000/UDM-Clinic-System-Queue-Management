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

The app role currently has database CONNECT and `public` schema USAGE, but no application-table
privileges. Read-only verification also found a pre-existing `CREATE` privilege on schema `public`;
this task does not change permissions, so that privilege needs separate DBA review before treating
the role as least-privilege runtime-only. The read-only DBA grant proposal is
[`server/sql/grant-udm-clinic-app-runtime.sql`](../server/sql/grant-udm-clinic-app-runtime.sql).
It grants current-table SELECT/INSERT and only the required UPDATE columns. It grants no DELETE,
sequence, schema/database CREATE, permission-table INSERT, or future-table defaults. Review and
approve it separately before execution. The app role remains distinct from the migration role.
