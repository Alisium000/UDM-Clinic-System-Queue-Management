# Database and Normalization Requirements

PostgreSQL is the approved database. Future core transactional entities must be modeled in Third Normal
Form (3NF).

## Required Properties

- Define primary keys and enforce foreign keys and referential integrity.
- Use appropriate PostgreSQL data types and meaningful unique constraints.
- Separate unrelated entities and prevent unnecessary data duplication.
- Add indexes only for justified query patterns.
- Preserve historical transaction integrity with explicit audit or historical models where approved.
- Use transactions for concurrent appointment, queue, and transaction operations.
- Prevent duplicate active queue entries and conflicting appointment reservations.
- Use version-controlled Prisma migrations for approved schema changes.
- Use parameterized queries for raw SQL.
- Apply consistent table, column, and index naming conventions.
- Store timestamps consistently and display date/time in the appropriate Philippine time zone.

## Phase 00 Boundaries

Do not create an ERD, production tables, models, migrations, or database resets during this phase.
Prisma configuration may exist, but schema relationships and clinic entities require explicit approval.

The application must eventually use a dedicated restricted database account instead of the
`postgres` administrator account. Document any intentional denormalization and its justification
before implementation.

## Logical 3NF reconciliation

The proposed design separates live state, historical transitions, configuration, authorization, and
aggregate reporting to remove repeating groups and redundant functional dependencies.

### First Normal Form

- Entity attributes contain no approved repeating lists.
- Role, permission, and service assignments use join entities.
- Schedule exceptions and status histories use separate rows.
- Queue priority, check-in, visit, and notification fields remain single-valued per record.

### Second Normal Form

- Historical entities use one surrogate key and reference the parent entity.
- Join entities contain the key pair and assignment-specific attributes.
- Service schedule and capacity data are separate entities rather than duplicated into queue or appointment rows.

### Third Normal Form

- Account status and role information are stored with the account or join entity, not duplicated in appointments.
- Patient category belongs to `Patient.currentCategory`; category transitions belong to `PatientCategoryHistory`.
- Service names are stored once in `ClinicService`; schedules and capacity reference the service.
- Queue live status remains in `QueueEntry`, while reasons and transitions use history entities.
- Public queue data is derived and is not stored as a patient-identifiable public entity.

### Functional dependency examples

- `account_id -> account_status, password_hash`
- `patient_id -> first_name, middle_name, last_name, suffix, date_of_birth, sex, contact_number, email_address, current_category, timestamps`
- `university_identity_id -> patient_id, identity_category, university_identifier, verification_status, verified_at, verified_by_actor_id`
- `appointment_id -> public_reference, patient_id, account_id?, service_id, slot_id, status, version`
- `queue_entry_id -> queue_id, patient_id, account_id?, appointment_id, walkin_type, status, position, version`
- `service_id, operating_date -> schedule and admission configuration associations`
- `check_in_pass_id -> target_type, target_id, expires_at, consumed_at`

These dependencies are proposed and must be reconciled against the actual Prisma implementation if models
are approved later.

### Deliberate non-normalized representations

None are approved or proposed. Aggregate reporting may use snapshots as derived historical data, but
values must be documented as derived rather than primary transactional state.

## Per-table normalization evidence

The primary key is the implementation key, but the analysis below uses meaningful candidate keys and
functional dependencies. It does not treat a surrogate key as automatic normalization evidence.

| Table | Candidate key(s) | Functional dependencies | 1NF/2NF/3NF and anomalies |
| --- | --- | --- | --- |
| Account | account_id | account_id -> credentials/status/timestamps | Atomic and separate from the independent Patient identity. 3NF. |
| Patient | patient_id | patient_id -> separate name components/date_of_birth/sex/contact_number/email_address/current_category/timestamps | Atomic attributes; optional fields remain nullable; no personal field is a candidate key. 3NF. |
| UniversityIdentity | university_identity_id; alternate key (identity_category, university_identifier) | university_identity_id -> patient/category/actual university-issued identifier/verification/actor/timestamps | 1NF. The actual identifier is stored after manual verification; the alternate key is permanently unique within its namespace and historical ownership is retained. 3NF at the proposed entity level. |
| PatientCategoryHistory | category_history_id; (patient_id, changed_at) candidate pending sequence policy | id -> patient/previous/new/category timestamp/actor | Append-only and atomic. 3NF. |
| RegistrationRequest | registration_request_id; one pending review per account/identity under policy | id -> submitted values/review/actor/timestamps | Future account registration process; Patient relationship remains subject to approval. 3NF. |
| Role | role_id; code | role_id/code -> name | Atomic reference entity. 3NF. |
| AccountRole | (account_id, role_id); optionally assignment_id | pair -> assigned_by/assigned_at | Associative entity removes many-to-many duplication. 3NF. |
| Permission | permission_id; code | permission_id/code -> name | Atomic reference entity. 3NF. |
| PermissionAssignment | assignment_id; (account_id,permission_id,service_id,revoked_at?) | id/pair -> scope/grant/actor/revocation | Atomic join entity. Avoid role-name or account-name repetition. 3NF. |
| AccountSession | session_id | session_id -> account/status/expiry/revoke timestamps | Atomic security entity. 3NF. |
| ClinicService | service_id; code | service_id/code -> name/description/enabled/version/timestamps | Atomic. Do not copy service name into appointments or queue rows. 3NF. |
| ServiceSchedule | schedule_id; (service_id,day,effective_from) | id/key -> service/day/open/close/effective range | Schedule semantics separated from date-specific exceptions. 3NF. |
| ScheduleException | schedule_exception_id; (service_id,exception_date,starts_at,ends_at) candidate | id/key -> service/date/type/time/reason | Atomic date-specific configuration. 3NF. |
| AdmissionConfiguration | admission_configuration_id; (service_id,operating_date) | id/key -> enabled modes/capacity/version | Atomic per service/day. 3NF. |
| AppointmentSlot | slot_id; (service_id,operating_date,starts_at,ends_at) | id/key -> service/date/start/end/capacity | Atomic capacity configuration. 3NF. |
| Appointment | appointment_id; public_reference; patient/service/slot candidate constraints pending | id -> patient/account association/service/slot/status/version/timestamps | Patient and service are references; no service name or patient identity duplicated. 3NF; account linkage and reservation constraints remain subject to their phases. |
| AppointmentStatusHistory | history_id; (appointment_id,to_status,created_at,actor) candidate | id -> appointment/from/to/reason/actor/time | 1NF. Fully event-based; no live appointment data duplicated. 3NF. |
| Queue | queue_id; (service_id,operating_date) | id/key -> service/date/status/version/timestamps | Atomic live service queue. 3NF. |
| QueueEntry | queue_entry_id; public queue number within queue under policy | id -> queue/patient/account association/appointment/type/position/status/priority/version/timestamps | 1NF. Patient identity is referenced by FK; Account is a separate optional authentication association. Pending public-number uniqueness is an integrity constraint. 3NF. |
| QueueStatusHistory | history_id; (queue_entry_id,created_at,sequence) candidate | id -> entry/from/to/reason/actor/time | 1NF and append-only. 3NF. |
| QueuePriorityChange | priority_change_id; (queue_entry_id,created_at) candidate | id -> entry/previous/new/reason/actor/time | 1NF audit-like history. 3NF. |
| CheckInPass | check_in_pass_id; opaque_token_hash | id/hash -> account/target/expiry/consumption/revoke/time | Raw token excluded. Target should use normalized target entity/typed association in implementation. 3NF proposed. |
| CheckInEvent | check_in_event_id | id -> pass/target/operator/outcome/time/reason | Atomic event; no success state or patient name copied. 3NF. |
| UrgentAdministrativeCase | urgent_case_id; public_reference | id -> patient/service/status/registrar/timestamps | Patient/service/registrar are FKs where the patient is identified. Medical severity is intentionally not modeled. 3NF. |
| AdministrativeVisit | visit_id; public_reference | id -> patient/account association/service/status/reason/personnel/timestamps | Patient identity is separate from optional account association. General reason only; no clinical notes. 3NF. |
| Notification | notification_id | id -> account/event/content/severity/read/expiry/time | Account context is FK. 3NF. |
| NotificationPreference | preference_id; (account_id,channel) | id/key -> account/channel/enabled/threshold/time | Channel-specific values separated from history. 3NF. |
| AuditLog | audit_log_id | id -> actor/action/entity/summary/outcome/context/time | Event entity has no mutable descriptive profile. 3NF. |
| CongestionMetricSnapshot | snapshot_id; (service_id,operating_date,interval_start,interval_end) | id/key -> service/date/interval/count/wait/utilization | Derived reporting snapshot, not authoritative live state. 3NF. |

## Identified anomalies and corrections

- Patient category must not be stored on Account: kept on Patient.currentCategory and change history.
- Role or permission names must not be copied into appointments or visits: kept in join/reference entities.
- Appointment state must not share QueueEntry state: separate entities and history tables.
- Service name and schedule must not repeat in queue rows: service FK is used.
- Public queue number must not imply patient identity: treated as derived or queue-scoped display data.
- Check-in pass raw material must not be stored: only a hash and server state are proposed.
- Reporting totals must not be authoritative live facts: snapshot is explicitly derived.
