# Development Log

## Temporary development account preparation

- Refactored development seeding to create only the approved `dev.*` accounts and one linked
  fictional `STUDENT` Patient.
- Added no-overwrite, transactional behavior; complete existing accounts are preserved and only
  missing accounts are created. Incomplete or conflicting seed state stops safely.
- Credentials are generated at seed time, hashed with Argon2id, and written to the ignored local
  handoff file. Password values were removed from the environment example.
- Permission seeding is an explicit blocked command pending PD-017 and PD-018 approval.
- Prepared, but did not execute, the app-role runtime grants in
  `server/sql/grant-udm-clinic-app-runtime.sql`.
- No database privileges, objects, records, or data were changed during this task.
