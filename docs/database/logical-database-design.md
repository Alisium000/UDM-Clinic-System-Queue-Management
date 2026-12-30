# Logical Database Design

This is a proposed 3NF logical design for future approval. It contains no physical Prisma models or migration statements.

## Identity and authorization

- `Patient(patient_id, first_name, middle_name?, last_name, suffix?, date_of_birth, sex [required
  uppercase `MALE` or `FEMALE`], contact_number,
  email_address?, current_category, created_at, updated_at)`
- `UniversityIdentity(university_identity_id, patient_id, identity_category, university_identifier,
  verification_status, verified_at?, verified_by_actor_id?, created_at, updated_at)`
- `PatientCategoryHistory(category_history_id, patient_id, previous_category?, new_category, changed_at,
  changed_by_actor_id?)`
- `Patient.sex` is the value declared or documented during clinic registration for clinic recordkeeping,
  not gender identity. It is required, must not be inferred or defaulted, and permits only `MALE` or
  `FEMALE`. Propose PostgreSQL `TEXT NOT NULL` with `CHECK (sex IN ('MALE', 'FEMALE'))` and matching
  backend validation. Clinic Personnel must select a value before completing Patient registration.
  Corrections must be deliberate and authorized; do not silently change historical values.
- `UniversityIdentity.university_identifier` stores the actual student number, faculty ID/faculty
  identifier, or employee ID/employee identifier from the credential after manual verification. Propose
  `TEXT NOT NULL`; `verified_at` is `TIMESTAMPTZ?`, and `verified_by_actor_id` is a nullable UUID
  reference until the actor relationship is approved. Do not duplicate Patient personal information.
  Decision 03 resolves permanent uniqueness within the `identity_category` namespace: propose
  `UNIQUE (identity_category, university_identifier)` across all retained records. Never reassign an
  identifier or change its historical Patient owner. This is system policy, not independently verified
  UDM administrative policy.
- `Account(account_id, password_hash, account_status, created_at, updated_at)` (future authentication
  entity; no required Patient dependency)
- `RegistrationRequest(registration_request_id, account_id?, patient_id?, submitted_identity?, review_status,
  reviewer_account_id?, decision_reason, created_at, resolved_at)` (future account-registration process;
  not required for admission applicant service)
- `Role(role_id, code, name)`
- `AccountRole(account_id, role_id, assigned_by_account_id, assigned_at)` join entity
- `Permission(permission_id, code, name)`
- `PermissionAssignment(permission_assignment_id, account_id, permission_id, service_id?, granted_by_account_id, assigned_at, revoked_at?)`
- `AccountSession(session_id, account_id, status, expires_at, revoked_at?, created_at, last_seen_at)`

## Clinic operations

- `ClinicService(service_id, code, name, description, enabled, version, created_at, updated_at)`
- `ServiceSchedule(schedule_id, service_id, day_of_week, opens_at, closes_at, effective_from, effective_to, version)`
- `ScheduleException(schedule_exception_id, service_id, exception_date, exception_type, starts_at?, ends_at?, reason)`
- `AdmissionConfiguration(admission_configuration_id, service_id, operating_date, appointment_enabled, walkin_enabled,
  capacity_limit?, version)`
- `AppointmentSlot(slot_id, service_id, operating_date, starts_at, ends_at, capacity_limit, version)`

## Appointments

- `Appointment(appointment_id, public_reference [STU-style], patient_id, account_id?, service_id, slot_id?, status, version,
  scheduled_at, confirmed_at?, cancelled_at?, completed_at?, created_at, updated_at)`
- `AppointmentStatusHistory(history_id, appointment_id, from_status?, to_status, reason?, changed_by_account_id?, created_at)`

## Queue

- `Queue(queue_id, service_id, operating_date, status, version, opened_at?, paused_at?, closed_at?)`
- `QueueEntry(queue_entry_id, queue_id, patient_id, public_number [UDM-C for physical visits], account_id?, appointment_id?, walkin_type, position?, status,
  priority_class?, priority_reason?, version, registered_at, called_at?, completed_at?, cancelled_at?)`
- `QueueStatusHistory(history_id, queue_entry_id, from_status?, to_status, reason?, changed_by_account_id?, created_at)`
- `QueuePriorityChange(priority_change_id, queue_entry_id, previous_priority?, new_priority, reason,
  changed_by_account_id, created_at)`
- `CheckInPass(check_in_pass_id, opaque_token_hash, account_id, target_type, target_id, expires_at,
  consumed_at?, revoked_at?, created_at)`
- `CheckInEvent(check_in_event_id, pass_id?, target_type, target_id, account_id?, operator_account_id,
  outcome, checked_in_at, reason?)`

## Urgent cases and visits

- `UrgentAdministrativeCase(urgent_case_id, public_reference, patient_id?, service_id?,
  status, registered_by_account_id, registered_at, completed_at?)`
- `AdministrativeVisit(visit_id, public_reference, patient_id?, account_id?, service_id, visit_status,
  general_reason, registered_by_account_id, occurred_at, completed_at?, created_at, updated_at)`

## Communication and accountability

- `Notification(notification_id, account_id, event_type, title, body, severity, read_at?, created_at, expires_at?)`
- `NotificationPreference(preference_id, account_id, channel, enabled, threshold_config?, updated_at)`
- `AuditLog(audit_log_id, actor_account_id?, action, entity_type, entity_id, changes_summary, outcome,
  ip_context?, created_at)`
- `CongestionMetricSnapshot(snapshot_id, service_id, operating_date, interval_start, interval_end,
  arrival_count, waiting_sample_count, average_wait_seconds?, queue_utilization?)`

## Relationship summary

- One Patient is a durable clinic identity and may exist without an Account.
- A Patient may have zero or more UniversityIdentity records and category-history records.
- Admission applicants may have no UniversityIdentity; the verified university-issued identifier is
  retained on UniversityIdentity, not used as the Patient primary key.
- Account and Patient relationship details remain outside this baseline unless future account approval
  introduces a required or optional link.
- Patient category is separate from the top-level authentication roles.
- UniversityIdentity stores the actual credential identifier after manual inspection, not merely that an
  ID was presented. It does not represent an official university directory or API integration.
- Future patient-specific appointments and queue entries reference `patient_id`; visit and urgent-case
  records reference Patient when a patient is identified. Account references, where retained for
  authentication or operation ownership, do not replace the Patient relationship. Exact account-to-Patient
  cardinality remains unresolved.
- Each schedule, capacity configuration, appointment slot, queue, and congestion snapshot belongs to a service.
- An appointment belongs to one Patient and optionally one slot; any associated Account is separate
  from the patient identity.
- A queue entry belongs to one queue and Patient and may reference an appointment or a virtual or
  physical walk-in registration.
- A visit and urgent case are associated with permitted accounts, services, and responsible personnel.
- Notification and audit records are owned by authorized accounts or actor context.

## Cardinality constraints

Constraint details that require institutional policy remain proposed: queue position uniqueness, appointment
reservation limits, priority classes, and virtual walk-in expiration.
