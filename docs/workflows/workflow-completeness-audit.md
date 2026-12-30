# Workflow Completeness Audit

This audit verifies the 13 major workflow areas required for Phase 02.03. The approved workflow
baseline remains the 46-use-case catalog. No workflow finalizes a pending institutional procedure.

## 1. Patient identity and university credential registration

- Trigger: Clinic Personnel search for or register a patient for a clinic visit.
- Actors: Clinic Personnel.
- Preconditions: The person is present or their approved clinic history is available.
- Main flow: Manually inspect the presented credential, identify its actual university-issued
  identifier, search for and manually confirm a possible Patient or create one when appropriate, then
  store the identifier and verification details in `UniversityIdentity`. Perform staff-assisted
  applicant lookup when no university credential is available.
- Alternatives: No existing match, admission number unavailable, uncertain smart-filter match, or a
  manually confirmed category transition when presented credentials support a new category.
- Exceptions: Unauthorized verification, uncertain identity, conflicting matches, or invalid data.
- State transitions: Patient category and UniversityIdentity verification states; category history is append-only.
- Authorization: Authorized Clinic Personnel perform manual verification and reuse confirmation.
- Data changes: Patient, UniversityIdentity, PatientCategoryHistory, and later authorization/audit records.
- Notifications: Patient notifications remain a future account-and-event phase.
- Postcondition: One confirmed Patient is reused or created; uncertain matches are not merged.
- Decisions: Actual identifier storage and permanent namespace-scoped uniqueness without reassignment
  are approved system decisions. Credential-status lifecycle and exact actor/account linkage remain
  unresolved; UDM administrative policy is not claimed as independently verified.

## 2. Authentication and portal access

- Trigger: An account submits credentials through the unified login.
- Actors: Patient, clinic personnel, Clinic Administrator.
- Preconditions: Valid account status is available.
- Main flow: Validate credentials, retrieve active roles and permissions, create server-managed session,
  and route to permitted portal.
- Alternatives: Password recovery, logout, role or permission change, session refresh.
- Exceptions: Invalid credentials, suspended account, expired session, privilege revocation, recovery abuse.
- State transitions: Anonymous to authenticated; active to expired/revoked session.
- Authorization: Server-side role, permission, ownership, service-scope and account-status checks.
- Data changes: Account, session, role, permission assignment, audit log.
- Postcondition: Only permitted portal operations are available.
- Decisions: PD-004, PD-005.

## 3. Clinic services and schedules

- Trigger: Authorized clinic administrator opens a service or schedule configuration.
- Actors: Clinic Administrator.
- Preconditions: Actor is authorized and service exists or is being created.
- Main flow: Create or update service, recurring schedule, date-specific exception, and admission policy.
- Alternatives: Enable/disable service, break, holiday, temporary closure.
- Exceptions: Overlapping schedules, conflicting capacity, unavailable service, schedule outside effective date.
- State transitions: Service enabled/disabled; schedule effective/expired; exception active/inactive.
- Authorization: Clinic-administrator authority and configuration audit.
- Data changes: ClinicService, ServiceSchedule, ScheduleException, AdmissionConfiguration.
- Notifications: Approved service interruption or reopening notification.
- Postcondition: Current availability is derived consistently without deleting historical records.
- Decisions: PD-001.

## 4. Appointment booking and confirmation

- Trigger: Patient selects an available slot and submits a booking.
- Actors: Patient, clinic personnel.
- Preconditions: Active patient, enabled service, valid operating window, and available capacity.
- Main flow: Revalidate availability, create appointment, reserve capacity under policy, return status and
  reference, and apply automatic or manual confirmation.
- Alternatives: Automatic confirmation, manual approval/rejection.
- Exceptions: Capacity conflict, duplicate booking, stale client state, invalid slot, transaction failure.
- State transitions: Requested to confirmed/pending/cancelled/rejected; appointment history is appended.
- Authorization: Patient owns booking; personnel review follows service scope.
- Data changes: Appointment, AppointmentStatusHistory, AppointmentSlot, audit and notification records.
- Postcondition: Accepted booking has a unique reference and no overbooking occurs.
- Decisions: PD-007, PD-008.

## 5. Appointment cancellation and rescheduling

- Trigger: Authorized patient or personnel requests cancellation or reschedule.
- Main flow: Validate deadline and permission, secure replacement slot if rescheduling, transition old and
  replacement states atomically, release or transfer capacity, notify and audit.
- Alternatives: Cancel, reschedule, manual policy.
- Exceptions: Replacement unavailable, stale slot, simultaneous check-in or cancellation, rollback.
- State transitions: Confirmed/pending to cancelled/rescheduled; replacement may be confirmed or pending.
- Data changes: Appointment records and history, slot or capacity state.
- Postcondition: Original reservation remains valid if replacement securing fails.
- Decisions: PD-007, PD-009.

## 6. Physical walk-ins

- Trigger: Patient arrives and authorized clinic personnel registers the walk-in.
- Preconditions: Patient is eligible, service is open, staff permission exists, and capacity permits.
- Main flow: Verify identity and arrival, create queue entry, return queue status, and emit audit update.
- Alternatives: Manual reference fallback or ineligible patient.
- Exceptions: Closed service, duplicate entry, capacity conflict, concurrent registration.
- State transitions: Walk-in waiting, called, completed/cancelled/abandoned as applicable.
- Authorization: Service-scoped clinic personnel.
- Data changes: Queue, QueueEntry, QueueStatusHistory, CheckInEvent where applicable.
- Postcondition: One active eligible entry exists or registration is rejected.
- Decisions: PD-010 to PD-013.

## 7. Virtual walk-ins and arrival

- Trigger: Authenticated eligible patient joins a same-day virtual walk-in.
- Main flow: Revalidate eligibility and admission mode, create virtual entry, show estimate and arrival
  instructions, verify physical arrival later, and move to active eligible queue status.
- Alternatives: Cancel before arrival, arrive before/within policy, manual identity fallback.
- Exceptions: Closed service, capacity conflict, duplicate entry, missed deadline or stale deadline policy,
  unverified arrival.
- State transitions: Virtual waiting to arrived/check-in waiting/expired/cancelled.
- Authorization: Patient ownership and service eligibility; personnel verify physical arrival.
- Data changes: QueueEntry, CheckInEvent or arrival record, status history, notification.
- Postcondition: Remote registration alone never establishes physical presence.
- Decisions: PD-012, PD-013.

## 8. QR and manual check-in

- Trigger: Approved pass or manual booking/reference is presented at the clinic.
- Main flow: Validate opaque pass/reference, match target, verify physical arrival and patient identity,
  atomically consume once, transition the appointment or queue state, and audit.
- Alternatives: Manual fallback.
- Exceptions: Unknown, expired, revoked, mismatched, duplicate, already consumed, or ineligible pass.
- State transitions: Eligible entry to checked-in; pass unused to consumed/rejected.
- Authorization: Authorized scan operator and service scope.
- Data changes: CheckInPass, CheckInEvent, Appointment or QueueEntry and history.
- Postcondition: One successful check-in exists for a registration.
- Decisions: PD-014.

## 9. Flexible mixed queue operations

- Trigger: An eligible appointment or walk-in becomes active, or personnel performs a queue action.
- Main flow: Apply the proposed flexible ordering policy, preserve stable relative order, call authorized
  entries, and publish authorized/public projections.
- Alternatives: Call, recall, skip, complete, pause, resume, priority adjustment.
- Exceptions: Simultaneous calls, stale state, urgent interruption, unavailable service, stale estimate.
- State transitions: Waiting to called/serving/skipped/recalled/completed/cancelled/expired.
- Authorization: Service-scoped personnel and explicit priority permission.
- Data changes: Queue, QueueEntry, QueueStatusHistory, QueuePriorityChange, audit.
- Postcondition: Queue state and public projection remain consistent and no routine position is overwritten.
- Decisions: PD-010, PD-011, PD-013.

## 10. Urgent interruption and recovery

- Trigger: Qualified authorized personnel registers or escalates an urgent administrative case.
- Main flow: Perform minimum registration, allow immediate attention, interrupt routine calling only if
  authorized, preserve existing queue positions, notify safely, resume and audit.
- Alternatives: Administrative completion after immediate care.
- Exceptions: Closed or unstaffed clinic; unavailable referral procedure.
- State transitions: Urgent case registered/in-progress/completed; routine queue paused/interrupted/resumed.
- Authorization: Qualified authorized personnel; no software severity classification.
- Data changes: UrgentAdministrativeCase, Queue/entry state, AdministrativeVisit, AuditLog.
- Postcondition: Routine positions are preserved and the urgent path is auditable.
- Decisions: PD-002.

## 11. Administrative visit completion

- Trigger: Authorized personnel completes an operational visit.
- Main flow: Select or verify patient and service, record general reason and status, associate responsible
  personnel, complete record, and audit.
- Exceptions: Unauthorized record access, missing patient, service mismatch.
- State transitions: Draft/created to completed/cancelled as policy permits.
- Authorization: Service-scoped personnel and account ownership for patient history.
- Data changes: AdministrativeVisit, AuditLog.
- Postcondition: The record contains no detailed clinical note or diagnosis.
- Decisions: PD-022.

## 12. Notifications

- Trigger: Approved appointment, queue, service, reminder or administrative event commits.
- Main flow: Create notification row, deliver in-app and supported browser notification when permitted,
  persist read state and history.
- Alternatives: Browser denied, unsupported, or application closed.
- Exceptions: Permission revoked, stale notification, duplicate event.
- State transitions: Created to available/delivered/read/expired.
- Authorization: Notification account ownership and approved event audience.
- Data changes: Notification, NotificationPreference, audit for administrative events.
- Postcondition: In-app history remains recoverable even if browser delivery fails.
- Decisions: PD-019.

## 13. Account and permission administration

- Trigger: Authorized Clinic Administrator changes account or permission state.
- Main flow: Validate authority and target scope, apply account status or permission assignment, revoke
  affected sessions where policy requires, and write audit.
- Alternatives: Clinic personnel account, patient account, administrator account, service-scoped
  permission, permission template.
- Exceptions: Unauthorized escalation, scope mismatch, self-privilege attempt, invalid target.
- State transitions: Account active/suspended/reactivated; permission assigned/revoked.
- Authorization: Clinic Administrator manages approved clinic and system scope.
- Data changes: Account, Role, AccountRole, Permission, PermissionAssignment, Session, AuditLog.
- Postcondition: User access and privilege audit reflect the same transaction.
- Decisions: PD-017, PD-018.
