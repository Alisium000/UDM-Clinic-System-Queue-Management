# Project Context

## Current phase

The PostgreSQL 18.7 foundation migration is applied and verified. Its 12 application tables are
owned by `udm_clinic_migrator`. The runtime role `udm_clinic_app` retains CONNECT and `public`
schema USAGE but has not yet received application-table privileges. It also has a pre-existing
`CREATE` privilege on `public`; this task did not change it, and it needs separate DBA review.

Temporary development account seeding is implemented but has not been run. It creates only
`dev.patient`, `dev.personnel`, and `dev.admin`, generates Argon2id-backed random passwords, and
requires a developer-supplied reserved mobile number for its fictional STUDENT Patient. Credentials
are written to the ignored `server/.local/` handoff path.

Permission creation and role-permission grants remain blocked by unresolved PD-017/PD-018. A
least-privilege DBA grant proposal is prepared in
[`server/sql/grant-udm-clinic-app-runtime.sql`](./server/sql/grant-udm-clinic-app-runtime.sql) but
has not been executed.

## Next approval boundary

Review and approve the runtime grant proposal before applying it. Separately provide local demo
Patient configuration and explicit approval before running account seeding. Do not run migrations,
permission seeding, or production account workflows without their own approval.
