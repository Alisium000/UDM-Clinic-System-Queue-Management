# Concurrency and Integrity Architecture

The proposed transaction strategy protects database state; Socket.IO never replaces database authority.

| Operation | Transaction boundary | Concurrency control | Failure behavior |
| --- | --- | --- | --- |
| Patient identity registration | One transaction for confirmed Patient reuse or creation, actual verified UniversityIdentity identifier and verification metadata, and any category history | Patient UUID key and staff confirmation; enforce permanent `UNIQUE (identity_category, university_identifier)` across retained records; reject duplicate assignments without transferring identifiers | Rollback leaves no partial Patient, identifier, verification metadata, or history record |
| Appointment booking | Revalidate slot and insert appointment/capacity state/history | Row lock or conditional capacity update; unique conflict constraint; version | One final-slot request succeeds; others receive conflict |
| Appointment approval | Update appointment and history, send persistent notification | Conditional status transition and version | Rejection of stale or invalid transition |
| Appointment cancellation | Update appointment/history; release capacity | Conditional status and slot/capacity transaction | Cancellation and check-in race resolves once to valid terminal state |
| Appointment rescheduling | Secure replacement first, then transition original atomically | Lock affected slots and appointment rows | Rollback preserves original when replacement cannot be secured |
| Walk-in registration | Create queue/entry with eligibility and capacity | Queue row lock/version; duplicate active constraints | Reject duplicate or closed/capacity conflict |
| Queue entry creation | Insert entry and relevant live state/history | Unique active entry and queue version | Concurrent duplicate requests produce one accepted entry |
| Patient check-in | Match pass or reference, update target and consume pass | Atomic pass status update and matching event unique constraint | Repeated/parallel scan returns one success and subsequent replay rejection |
| Call next patient | Lock/conditional update queue and target entry | Service/queue row lock or optimistic version | One simultaneous caller advances; other receives conflict |
| Queue completion | Update entry/status history/queue state | Conditional entry version | Stale completion is rejected or reloaded |
| Priority adjustment | Update priority/history with explicit reason | Entry lock/version and permission recheck | Unauthorized or stale request rejected |
| Urgent interruption | Update urgent case and queue/paused state atomically | Queue lock and authorized actor check | Routine positions remain unmodified on rollback |
| Visit completion | Insert visit and history/audit atomically | Conditional operational record and authorized service scope | Partial visit/audit state rolls back |
| Permission/role change | Update assignment and audit, invalidate or refresh sessions where approved | Role/permission row lock and actor authority recheck | Privilege escalation cannot partially commit |

## Idempotency

Use request or operation identifiers for:

- Appointment booking retries.
- Walk-in registration retries.
- QR pass consumption.
- Queue call/complete actions.
- Registration decision and account status actions.

An idempotency key must return the confirmed server state and must not replay a side effect.

## Database invariants

- Primary keys establish unique rows.
- Foreign keys establish referential integrity.
- Unique constraints establish one active identity or entry where policy permits.
- Check constraints establish valid enums, capacities and time ranges.
- Transactions establish consistent mutation groups.
- Backend authorization establishes actor, ownership and service boundaries.
- No foreign key or realtime event alone prevents overbooking or duplicate check-in.
