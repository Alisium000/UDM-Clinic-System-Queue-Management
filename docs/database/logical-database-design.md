# Logical Database Design

This is a proposed 3NF logical design for future approval. It contains no physical Prisma models or migration statements.

## Identity and authorization

- `Account(account_id, directory_record_id?, patient_profile_id?, password_hash, account_status, created_at, updated_at)`
- `PatientProfile(patient_profile_id, account_id, category, display_name, contact_preference, created_at, updated_at)`
- `UniversityDirectoryRecord(directory_record_id, university_identifier, full_name, category, status, source, created_at, updated_at)`
- `RegistrationRequest(registration_request_id, account_id?, directory_record_id?, submitted_identity, review_status, reviewer_account_id?, decision_reason, created_at, resolved_at)`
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

- `Appointment(appointment_id, public_reference, account_id, service_id, slot_id?, status, version,
  scheduled_at, confirmed_at?, cancelled_at?, completed_at?, created_at, updated_at)`
- `AppointmentStatusHistory(history_id, appointment_id, from_status?, to_status, reason?, changed_by_account_id?, created_at)`

## Queue

- `Queue(queue_id, service_id, operating_date, status, version, opened_at?, paused_at?, closed_at?)`
- `QueueEntry(queue_entry_id, queue_id, account_id?, appointment_id?, walkin_type, position?, status,
  priority_class?, priority_reason?, version, registered_at, called_at?, completed_at?, cancelled_at?)`
- `QueueStatusHistory(history_id, queue_entry_id, from_status?, to_status, reason?, changed_by_account_id?, created_at)`
- `QueuePriorityChange(priority_change_id, queue_entry_id, previous_priority?, new_priority, reason,
  changed_by_account_id, created_at)`
- `CheckInPass(check_in_pass_id, opaque_token_hash, account_id, target_type, target_id, expires_at,
  consumed_at?, revoked_at?, created_at)`
- `CheckInEvent(check_in_event_id, pass_id?, target_type, target_id, account_id?, operator_account_id,
  outcome, checked_in_at, reason?)`

## Urgent cases and visits

- `UrgentAdministrativeCase(urgent_case_id, public_reference, patient_account_id?, service_id?,
  status, registered_by_account_id, registered_at, completed_at?)`
- `AdministrativeVisit(visit_id, public_reference, account_id?, service_id, visit_status,
  general_reason, registered_by_account_id, occurred_at, completed_at?, created_at, updated_at)`

## Communication and accountability

- `Notification(notification_id, account_id, event_type, title, body, severity, read_at?, created_at, expires_at?)`
- `NotificationPreference(preference_id, account_id, channel, enabled, threshold_config?, updated_at)`
- `AuditLog(audit_log_id, actor_account_id?, action, entity_type, entity_id, changes_summary, outcome,
  ip_context?, created_at)`
- `CongestionMetricSnapshot(snapshot_id, service_id, operating_date, interval_start, interval_end,
  arrival_count, waiting_sample_count, average_wait_seconds?, queue_utilization?)`

## Relationship summary

- One account may have one patient profile and one or more roles.
- An account or directory record may support registration requests.
- Each schedule, capacity configuration, appointment slot, queue, and congestion snapshot belongs to a service.
- An appointment belongs to one account and optionally one slot.
- A queue entry belongs to one queue and may reference an appointment or a virtual or physical walk-in registration.
- A visit and urgent case are associated with permitted accounts, services, and responsible personnel.
- Notification and audit records are owned by authorized accounts or actor context.

## Cardinality constraints

Constraint details that require institutional policy remain proposed: queue position uniqueness, appointment
reservation limits, priority classes, and virtual walk-in expiration.
