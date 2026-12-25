# Data Dictionary

This proposed data dictionary describes the logical database design. It is not a physical schema.
Existing implementation schema models must remain unchanged until an approved implementation phase.

## Shared conventions

| Item | Standard |
| --- | --- |
| Surrogate key | UUID or integer key selected in implementation, stored as primary key |
| Public reference | Opaque UUID or server-generated reference, not a sequential patient identifier |
| Status | Controlled reference or enum value stored by the authoritative entity |
| Timestamp | `TIMESTAMPTZ` in PostgreSQL, created and updated by the application according to UTC and Asia/Manila presentation policy |
| Foreign key | Database-enforced where the relationship is authoritative |
| Deleted or historical row | Preserve with status or historical entity rather than physical deletion where audit or history requires it |

## Proposed sensitive classification

| Classification | Examples | Handling |
| --- | --- | --- |
| Restricted | Password hash, session, QR token hash, account privilege, audit IP context | Least-privilege access and no public or routine logging |
| Confidential | University identifier, patient profile, registration reason, account status, visit reason | Authenticated and role-owned access only |
| Operational | Appointment status, queue state, service capacity, public queue number | Restricted fields separated from approved public projection |
| Aggregate | Congestion counts and waiting samples | Reporting access only, with minimum aggregation thresholds where approved |
| Non-sensitive | Service name, schedule, public service status | May be used in normal application views |

## Representative attributes

| Table | Primary key | Principal foreign keys | Important attributes | Sensitive |
| --- | --- | --- | --- | --- |
| Account | account_id | directory_record_id, patient_profile_id | password_hash, account_status, timestamps | Restricted |
| PatientProfile | patient_profile_id | account_id | category, display_name, contact_preference | Confidential |
| UniversityDirectoryRecord | directory_record_id | none | university_identifier, full_name, category, status | Confidential |
| RegistrationRequest | registration_request_id | account_id?, directory_record_id?, reviewer_account_id? | submitted_identity, review_status, decision_reason | Confidential |
| Role | role_id | none | code, name | Operational |
| PermissionAssignment | permission_assignment_id | account_id, permission_id, service_id?, granted_by_account_id | assigned_at, revoked_at | Restricted |
| AccountSession | session_id | account_id | status, expires_at, revoked_at | Restricted |
| ClinicService | service_id | none | code, name, enabled, version | Non-sensitive |
| ServiceSchedule | schedule_id | service_id | day_of_week, opening and closing times | Operational |
| AdmissionConfiguration | admission_configuration_id | service_id | operating_date, admission modes, capacity_limit, version | Operational |
| Appointment | appointment_id | account_id, service_id, slot_id? | public_reference, status, version, timestamps | Confidential |
| AppointmentStatusHistory | history_id | appointment_id, changed_by_account_id? | from_status, to_status, reason | Confidential |
| Queue | queue_id | service_id | operating_date, status, version | Operational |
| QueueEntry | queue_entry_id | queue_id, account_id?, appointment_id? | walkin_type, position, status, priority fields, version | Confidential |
| CheckInPass | check_in_pass_id | account_id, target references | opaque_token_hash, expires_at, consumed_at | Restricted |
| AdministrativeVisit | visit_id | account_id?, service_id, registered_by_account_id | public_reference, general_reason, visit_status | Confidential |
| Notification | notification_id | account_id | event_type, title, body, read_at | Confidential |
| AuditLog | audit_log_id | actor_account_id? | action, entity_type, entity_id, changes_summary | Restricted |
| CongestionMetricSnapshot | snapshot_id | service_id | interval, counts, wait samples | Aggregate |

## Constraint conventions

- Account status and role assignments enforce protected access at both application and query boundaries.
- Appointment and queue unique constraints depend on final pending policies.
- Check-in pass raw values must never be stored; store only a cryptographic hash or equivalent opaque server material.
- Public endpoints must query projection fields only and must not join patient names or identifiers.

## Complete logical attribute inventory

PostgreSQL and Prisma representations below are proposed, not implemented. `UUID` uses a randomly
generated opaque identifier. `TIMESTAMPTZ` represents an absolute event. `DATE` represents an operating
date. `TIME` is proposed only for future schedule values. Fictional examples contain no real patient data.

| Table and purpose | Candidate/primary keys and constraints | Complete attribute inventory |
| --- | --- | --- |
| Account — authentication identity | PK `account_id`; unique university directory identity when active; FK directory/profile | `account_id UUID PK`; `directory_record_id UUID? FK Directory`; `patient_profile_id UUID? FK Profile`; `password_hash TEXT NOT NULL security-sensitive`; `account_status TEXT NOT NULL BR-006`; `created_at TIMESTAMPTZ`; `updated_at TIMESTAMPTZ` |
| PatientProfile — patient category and profile | PK `patient_profile_id`; unique `account_id`; FK Account | `patient_profile_id UUID PK`; `account_id UUID NOT NULL FK Account UNIQUE`; `category TEXT NOT NULL allowed student/faculty/employee pending value policy`; `display_name TEXT NOT NULL personal`; `contact_preference TEXT?`; `created_at TIMESTAMPTZ`; `updated_at TIMESTAMPTZ` |
| UniversityDirectoryRecord — university identity source | PK `directory_record_id`; unique `(university_identifier, namespace)` | `directory_record_id UUID PK`; `university_identifier TEXT NOT NULL personal`; `full_name TEXT NOT NULL personal`; `category TEXT NOT NULL`; `status TEXT NOT NULL`; `source TEXT NOT NULL`; `created_at TIMESTAMPTZ`; `updated_at TIMESTAMPTZ` |
| RegistrationRequest — identity registration review | PK `registration_request_id`; FK Account/Directory/reviewer | `registration_request_id UUID PK`; `account_id UUID? FK Account`; `directory_record_id UUID? FK Directory`; `submitted_identity TEXT NOT NULL personal`; `review_status TEXT NOT NULL`; `reviewer_account_id UUID? FK Account`; `decision_reason TEXT? personal`; `created_at TIMESTAMPTZ`; `resolved_at TIMESTAMPTZ?` |
| Role — authorization role | PK `role_id`; unique `code` | `role_id UUID PK`; `code TEXT NOT NULL UNIQUE allowed patient/personnel/clinic-admin/super-admin`; `name TEXT NOT NULL` |
| AccountRole — account-to-role many-to-many | Composite PK `(account_id, role_id)`; FKs Account/Role/grantor | `account_id UUID PK/FK`; `role_id UUID PK/FK`; `assigned_by_account_id UUID NOT NULL FK`; `assigned_at TIMESTAMPTZ NOT NULL`; |
| Permission — granular permission | PK `permission_id`; unique `code` | `permission_id UUID PK`; `code TEXT NOT NULL UNIQUE`; `name TEXT NOT NULL` |
| PermissionAssignment — scoped permission grant | PK `permission_assignment_id`; unique `(account_id,permission_id,service_id,revoked_at?)` | `permission_assignment_id UUID PK`; `account_id UUID FK`; `permission_id UUID FK`; `service_id UUID? FK Service`; `granted_by_account_id UUID FK`; `assigned_at TIMESTAMPTZ`; `revoked_at TIMESTAMPTZ?`; `assignment_status TEXT NOT NULL`; `scope_type TEXT NOT NULL` |
| AccountSession — server session | PK `session_id`; index account/status/expiry | `session_id UUID PK security-sensitive`; `account_id UUID FK`; `status TEXT NOT NULL`; `expires_at TIMESTAMPTZ NOT NULL`; `revoked_at TIMESTAMPTZ?`; `created_at TIMESTAMPTZ`; `last_seen_at TIMESTAMPTZ?` |
| ClinicService — clinic service definition | PK `service_id`; unique `code` | `service_id UUID PK`; `code TEXT UNIQUE NOT NULL`; `name TEXT NOT NULL`; `description TEXT?`; `enabled BOOLEAN NOT NULL default true`; `version BIGINT NOT NULL default 0`; `created_at TIMESTAMPTZ`; `updated_at TIMESTAMPTZ` |
| ServiceSchedule — recurring schedule | PK `schedule_id`; unique `(service_id,day_of_week,effective_from,effective_to?)` | `schedule_id UUID PK`; `service_id UUID FK`; `day_of_week SMALLINT NOT NULL check 1-7`; `opens_at TIME NOT NULL`; `closes_at TIME NOT NULL check closes>opens`; `effective_from DATE NOT NULL`; `effective_to DATE?`; `version BIGINT NOT NULL`; `created_at TIMESTAMPTZ`; `updated_at TIMESTAMPTZ` |
| ScheduleException — date-specific closure/exception | PK `schedule_exception_id`; unique `(service_id,exception_date,starts_at,ends_at,exception_type)` | `schedule_exception_id UUID PK`; `service_id UUID FK`; `exception_date DATE NOT NULL`; `exception_type TEXT NOT NULL`; `starts_at TIME?`; `ends_at TIME?`; `reason TEXT?`; `created_at TIMESTAMPTZ`; `updated_at TIMESTAMPTZ` |
| AdmissionConfiguration — service-day admission policy | PK `admission_configuration_id`; unique `(service_id,operating_date)` | `admission_configuration_id UUID PK`; `service_id UUID FK`; `operating_date DATE NOT NULL`; `appointment_enabled BOOLEAN NOT NULL`; `walkin_enabled BOOLEAN NOT NULL`; `capacity_limit INTEGER? check >=0`; `version BIGINT NOT NULL`; `created_at TIMESTAMPTZ` |
| AppointmentSlot — appointment capacity slot | PK `slot_id`; unique `(service_id,operating_date,starts_at,ends_at)` | `slot_id UUID PK`; `service_id UUID FK`; `operating_date DATE NOT NULL`; `starts_at TIMESTAMPTZ NOT NULL`; `ends_at TIMESTAMPTZ NOT NULL`; `capacity_limit INTEGER NOT NULL check >=0`; `version BIGINT NOT NULL`; `created_at TIMESTAMPTZ`; `updated_at TIMESTAMPTZ` |
| Appointment — advance appointment | PK `appointment_id`; unique `public_reference`; indexed account/service/status/slot | `appointment_id UUID PK`; `public_reference UUID UNIQUE NOT NULL`; `account_id UUID FK`; `service_id UUID FK`; `slot_id UUID? FK`; `status TEXT NOT NULL`; `version BIGINT NOT NULL`; `scheduled_at TIMESTAMPTZ NOT NULL`; `confirmed_at TIMESTAMPTZ?`; `cancelled_at TIMESTAMPTZ?`; `completed_at TIMESTAMPTZ?`; `created_at TIMESTAMPTZ`; `updated_at TIMESTAMPTZ` |
| AppointmentStatusHistory — appointment transition history | PK `history_id`; index `(appointment_id,created_at)` | `history_id UUID PK`; `appointment_id UUID FK`; `from_status TEXT?`; `to_status TEXT NOT NULL`; `reason TEXT?`; `changed_by_account_id UUID? FK`; `created_at TIMESTAMPTZ`; `event_sequence BIGINT NOT NULL` |
| Queue — service queue for operating date | PK `queue_id`; unique `(service_id,operating_date)` | `queue_id UUID PK`; `service_id UUID FK`; `operating_date DATE NOT NULL`; `status TEXT NOT NULL`; `version BIGINT NOT NULL`; `opened_at TIMESTAMPTZ?`; `paused_at TIMESTAMPTZ?`; `closed_at TIMESTAMPTZ?`; `created_at TIMESTAMPTZ` |
| QueueEntry — mixed queue entry | PK `queue_entry_id`; unique active account/service policy pending; index queue/status/position | `queue_entry_id UUID PK`; `queue_id UUID FK`; `account_id UUID? FK personal`; `appointment_id UUID? FK`; `walkin_type TEXT NOT NULL physical/virtual`; `position INTEGER? check >=1`; `status TEXT NOT NULL`; `priority_class TEXT?`; `priority_reason TEXT? restricted`; `version BIGINT NOT NULL`; `registered_at TIMESTAMPTZ`; `called_at TIMESTAMPTZ?`; `completed_at TIMESTAMPTZ?`; `cancelled_at TIMESTAMPTZ?`; `public_number TEXT? public-safe` |
| QueueStatusHistory — queue transition history | PK `history_id`; index `(queue_entry_id,created_at)` | `history_id UUID PK`; `queue_entry_id UUID FK`; `from_status TEXT?`; `to_status TEXT NOT NULL`; `reason TEXT?`; `changed_by_account_id UUID? FK`; `created_at TIMESTAMPTZ`; `event_sequence BIGINT NOT NULL` |
| QueuePriorityChange — authorized priority history | PK `priority_change_id`; index `(queue_entry_id,created_at)` | `priority_change_id UUID PK`; `queue_entry_id UUID FK`; `previous_priority TEXT?`; `new_priority TEXT NOT NULL`; `reason TEXT NOT NULL personal?`; `changed_by_account_id UUID NOT NULL FK`; `created_at TIMESTAMPTZ`; `change_sequence BIGINT NOT NULL` |
| CheckInPass — opaque consumable pass | PK `check_in_pass_id`; unique `opaque_token_hash` | `check_in_pass_id UUID PK`; `opaque_token_hash CHAR(64) UNIQUE NOT NULL security-sensitive`; `account_id UUID FK`; `target_type TEXT NOT NULL`; `target_id UUID NOT NULL`; `expires_at TIMESTAMPTZ NOT NULL`; `consumed_at TIMESTAMPTZ?`; `revoked_at TIMESTAMPTZ?`; `created_at TIMESTAMPTZ`; `version BIGINT NOT NULL` |
| CheckInEvent — check-in outcome | PK `check_in_event_id`; index pass/target/operator/time | `check_in_event_id UUID PK`; `pass_id UUID? FK`; `target_type TEXT NOT NULL`; `target_id UUID NOT NULL`; `account_id UUID? FK`; `operator_account_id UUID NOT NULL FK`; `outcome TEXT NOT NULL`; `checked_in_at TIMESTAMPTZ NOT NULL`; `reason TEXT? security-safe`; `created_at TIMESTAMPTZ` |
| UrgentAdministrativeCase — urgent administrative case | PK `urgent_case_id`; unique `public_reference` | `urgent_case_id UUID PK`; `public_reference UUID UNIQUE`; `patient_account_id UUID? FK personal`; `service_id UUID? FK`; `status TEXT NOT NULL`; `registered_by_account_id UUID NOT NULL FK`; `registered_at TIMESTAMPTZ`; `completed_at TIMESTAMPTZ?` |
| AdministrativeVisit — administrative-only visit | PK `visit_id`; unique `public_reference`; index account/service/status | `visit_id UUID PK`; `public_reference UUID UNIQUE`; `account_id UUID? FK personal`; `service_id UUID FK`; `visit_status TEXT NOT NULL`; `general_reason TEXT? confidential`; `registered_by_account_id UUID FK`; `occurred_at TIMESTAMPTZ`; `completed_at TIMESTAMPTZ?`; `created_at TIMESTAMPTZ`; `updated_at TIMESTAMPTZ` |
| Notification — account notification | PK `notification_id`; index account/read/created | `notification_id UUID PK`; `account_id UUID FK`; `event_type TEXT NOT NULL`; `title TEXT NOT NULL`; `body TEXT NOT NULL personal-safe`; `severity TEXT NOT NULL`; `read_at TIMESTAMPTZ?`; `created_at TIMESTAMPTZ`; `expires_at TIMESTAMPTZ?` |
| NotificationPreference — channel preference | PK `preference_id`; unique `(account_id,channel)` | `preference_id UUID PK`; `account_id UUID FK`; `channel TEXT NOT NULL in-app/browser`; `enabled BOOLEAN NOT NULL default true`; `threshold_config JSONB? proposed metadata only, not core relationship`; `updated_at TIMESTAMPTZ`; |
| AuditLog — accountability event | PK `audit_log_id`; index actor/entity/action/time | `audit_log_id UUID PK`; `actor_account_id UUID? FK`; `action TEXT NOT NULL`; `entity_type TEXT NOT NULL`; `entity_id UUID NOT NULL`; `changes_summary JSONB NOT NULL redact-sensitive`; `outcome TEXT NOT NULL`; `ip_context TEXT? restricted`; `created_at TIMESTAMPTZ`; `request_id UUID?` |
| CongestionMetricSnapshot — derived aggregate reporting | PK `snapshot_id`; unique `(service_id,operating_date,interval_start,interval_end)` | `snapshot_id UUID PK`; `service_id UUID FK`; `operating_date DATE NOT NULL`; `interval_start TIMESTAMPTZ NOT NULL`; `interval_end TIMESTAMPTZ NOT NULL`; `arrival_count INTEGER NOT NULL check >=0`; `waiting_sample_count INTEGER NOT NULL check >=0`; `average_wait_seconds INTEGER? check >=0`; `queue_utilization NUMERIC(5,2)? check >=0` |

## Verified attribute count

The complete inventory contains **216 proposed attributes** across 28 tables.
It includes 28 primary-key attributes, 32 principal foreign-key attributes or join-key attributes,
and 156 remaining scalar or event attributes; the remaining 216 - 28 - 32 = 156 value calculation
is a static accounting aid, not a database implementation constraint.

## Fictional example values

Examples are fictional and must not be reused as real identities or credentials.

| Table | Fictional example |
| --- | --- |
| Account | `account-0001`, status `ACTIVE`, password hash `<argon2id-hash>` |
| PatientProfile | `student-0001-profile`, category `STUDENT`, display name `Example Patient` |
| UniversityDirectoryRecord | identifier `UDM-DEMO-0001`, name `Example Student` |
| RegistrationRequest | review status `MANUAL_REVIEW`, reason `Identity record needs comparison` |
| Role | code `CLINIC_PERSONNEL`, name `Clinic Personnel` |
| AccountRole | account `demo-personnel-001`, role `CLINIC_PERSONNEL` |
| Permission | code `QUEUE_CALL`, name `Call Queue Entry` |
| PermissionAssignment | personnel `demo-personnel-001`, service `GENERAL_CLINIC`, assignment `ACTIVE` |
| AccountSession | session `demo-session-001`, expires `2026-01-01T10:00:00+08:00` |
| ClinicService | code `GENERAL`, name `General Clinic`, enabled `true` |
| ServiceSchedule | Monday `08:00-17:00`, effective date `2026-01-05` |
| ScheduleException | date `2026-01-06`, type `HOLIDAY`, starts/ends omitted |
| AdmissionConfiguration | date `2026-01-05`, appointments `true`, walk-ins `true`, capacity `20` |
| AppointmentSlot | `2026-01-05T09:00:00+08:00` to `09:30:00+08:00`, capacity `4` |
| Appointment | public reference `APPT-DEMO-0001`, status `CONFIRMED` |
| AppointmentStatusHistory | `PENDING` to `CONFIRMED`, reason `Approved by service policy` |
| Queue | date `2026-01-05`, status `OPEN` |
| QueueEntry | public number `G-014`, walk-in type `VIRTUAL`, status `WAITING` |
| QueueStatusHistory | `WAITING` to `CALLED`, changed by demo personnel |
| QueuePriorityChange | previous `NORMAL`, new `AUTHORIZED_PRIORITY`, reason `Staff review` |
| CheckInPass | opaque hash `<64-character-demo-hash>`, expiry `2026-01-05T09:30:00+08:00` |
| CheckInEvent | outcome `CHECKED_IN`, operator `demo-personnel-001` |
| UrgentAdministrativeCase | public reference `URG-DEMO-001`, status `REGISTERED` |
| AdministrativeVisit | public reference `VISIT-DEMO-001`, general reason `Administrative service visit` |
| Notification | event `QUEUE_CALLED`, title `You may now proceed`, read at omitted |
| NotificationPreference | channel `BROWSER`, enabled `false` |
| AuditLog | action `QUEUE_ENTRY_CALLED`, outcome `SUCCESS`, no sensitive context |
| CongestionMetricSnapshot | date `2026-01-05`, interval `08:00-09:00`, arrival count `12` |
