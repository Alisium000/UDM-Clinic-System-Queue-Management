# Business Rules and Workflows

This document expands approved requirements without establishing institutional procedures that remain
pending. State transitions below are design baselines for future implementation approval, not implemented behavior.

## Authentication and Registration

### Unified login

1. A patient or staff account submits credentials through the unified login interface.
2. The server validates credentials and retrieves authorization scope.
3. The session is created only after server-side validation.
4. The system routes the account to the permitted portal.
5. Account suspension or an invalid session is rejected before portal access.

### Patient identity and university credential verification

1. Clinic Personnel search for an existing Patient or register a durable Patient identity.
2. For a student, faculty member, or employee, Personnel manually inspect the presented university
   credential.
3. Personnel record the minimum university identifier and credential category on UniversityIdentity.
4. Personnel mark the identity verified and record the verification timestamp and responsible actor
   when supported by the later authorization model.

The system does not claim independent validation against an official university directory. Admission
applicants may be registered without credentials or an account. PD-003 is resolved for this project scope
as manual credential inspection; exact identifier lifecycle and institutional policy remain unresolved.

## Clinic Services and Schedules

Clinic administrators configure services and operating schedules. A service may be enabled or disabled
without deleting historical records. Admission modes and capacity settings are service and operating-day
configuration.

## Appointment Lifecycle

Proposed states: requested, pending review where applicable, confirmed, cancelled, rescheduled,
checked-in, completed, and no-show. A reschedule is represented consistently as a lifecycle transition
or as superseding and replacement records according to the chosen audit design.

Before acceptance, the server revalidates the service window and approved capacity. Appointment
confirmation may be automatic or manual under a configurable service policy. PD-007, PD-008, and PD-009
must be resolved before final status and deadline values are implemented.

## Mixed Queue

Each clinic service owns an independent queue shared by appointment and walk-in entries. The design
separates appointment and queue lifecycles and prevents duplicate active entries where policy allows.

Proposed queue states: waiting, called, currently serving, completed, skipped, recalled, expired,
cancelled, and abandoned where applicable. Final insertion, priority, and tie-breaking policies are
pending in PD-010 and PD-011.

Urgent personnel-directed cases are outside ordinary admission restriction only as authorized by the
pending institutional policy (PD-002). Routine queue positions must not be overwritten or deleted by
an urgent interruption.

## Physical and Virtual Walk-ins

- The shared clinic QR code available at the campus clinic opens a public on-site registration form.
- UDM students and non-student admission applicants use this form and share one daily UDM-C queue
  sequence, which resets each clinic day.
- Every physical visit requires a new registration and queue number, including follow-up visits.
- Online student appointment references use the separate STU prefix; appointment and physical queue
  references are independent.
- The frontend preview starts its in-memory sequence at UDM-C-001 and increments on each submission.
  It does not create queue records, persist data, or provide concurrency protection.
- Virtual walk-ins require an authenticated eligible patient and same-day service eligibility.
- Virtual registration does not establish physical arrival.
- QR or manual reference check-in establishes and records the physical process.
- Expiration, abandonment, and grace periods remain pending in PD-012 and PD-013.

## QR-Assisted Check-in

The shared clinic QR is a public registration entrypoint, not an individual student QR or an
appointment check-in token. Separately, an appointment or eligible registration check-in QR pass is
an opaque, server-validated, expiring reference. Successful validation requires the matching eligible
registration, authorized operator, and physical identity/arrival verification. Unknown, expired,
consumed, mismatched, or ineligible passes are rejected. A manual reference follows the same
duplicate and identity safeguards. Final token storage and lifetime remain PD-014.

## Waiting-Time Estimation

Waiting estimates are approximate ranges and must remain labelled as estimates. The design uses approved
operational observations and returns an insufficient-data state when its confidence threshold is not met.
Formula and thresholds are pending in PD-015 and PD-016.

## Notifications and Public Display

Notification delivery is authorized in-app history with optional browser notification and in-app fallback.
No email, SMS, or background web push is included. Public queue content is limited to approved queue
numbers and service or delay status; names and identifiers are excluded.

## Administrative Operations

Clinic Administrators manage directory and patient accounts, personnel scope, clinic services,
schedules, reporting, administrator accounts and privileges, and authorized clinic and system
settings. The role consolidates the administrative responsibilities under one approved role; sensitive
changes remain subject to authorization, scope checks, confirmation where appropriate, and audit records.

Administrative visit records contain only permitted identity, service, general reason, status, and
responsible-personnel information. Detailed clinical notes, diagnoses, prescriptions, and histories are
excluded.

## Workflow Cross References

| Workflow                        | Primary use cases        | Related requirements               | Pending decisions |
| ------------------------------- | ------------------------ | ---------------------------------- | ----------------- |
| Authentication and registration | UC-001 to UC-005         | FR-001 to FR-013                   | PD-003 to PD-006  |
| Services and schedules          | UC-006 to UC-009         | FR-014 to FR-020                   | PD-001            |
| Appointment lifecycle           | UC-010 to UC-016         | FR-021 to FR-031                   | PD-007 to PD-009  |
| Walk-in and queue               | UC-017 to UC-026         | FR-032 to FR-057                   | PD-010 to PD-013  |
| Urgent cases                    | UC-027 to UC-029         | FR-051 to FR-057                   | PD-002            |
| QR check-in                     | UC-030 to UC-032         | FR-058 to FR-064                   | PD-014            |
| Public queue and estimation     | UC-019 to UC-020, UC-025 | FR-038, FR-065 to FR-074           | PD-015 to PD-016  |
| Notifications                   | UC-033 to UC-035         | FR-088 to FR-095                   | PD-019            |
| Visit records                   | UC-036 to UC-037         | FR-096 to FR-101                   | PD-022            |
| Administration and analytics    | UC-038 to UC-046         | FR-075 to FR-087, FR-102 to FR-106 | PD-017 to PD-024  |
