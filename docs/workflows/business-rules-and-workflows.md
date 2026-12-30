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

1. A student, faculty member, or university employee presents their university-issued credential.
2. Authorized Clinic Personnel manually inspect the credential and identify the actual student number,
   faculty identifier, or employee identifier shown on it.
3. Personnel search for an existing Patient using the identifier and manually confirm any possible
   match, or create a Patient when appropriate. A match is not automatic identity confirmation.
4. Personnel associate the actual identifier and affiliation category with the correct Patient in
   `UniversityIdentity` after verification.
5. Personnel record the verification timestamp and responsible actor details according to the approved
   system design; the verifying actor/account relationship remains unresolved.
6. Authorized Clinic Personnel may use the stored identifier to locate a returning Patient. Ambiguous
   results require further manual confirmation; they must not trigger an automatic merge.

University identifiers are permanently unique within their `identityCategory` namespace across retained
records. Once associated with a Patient, an identifier remains historically owned by that Patient; it
must not be reassigned, transferred, or released when the person's affiliation ends. This is the system's
identity-management policy, not a claim about independently verified UDM administrative policy.

No official university API or directory integration is assumed, and the system does not generate
replacement university IDs. Admission applicants may be registered without credentials, a student number,
or a `UniversityIdentity`.

### Applicant-to-student transition

An admission applicant may be located by admission/application number when available or through the
staff-assisted Patient History smart filter. Possible matches require manual identity confirmation.
After enrollment and the student credential are manually verified, retain the same Patient UUID, record
the actual student number in a `STUDENT` UniversityIdentity, change the category to `STUDENT`, append a
PatientCategoryHistory transition, and preserve all prior clinic history. An admission/application number
is not a student number; do not automatically merge Patients based on names or other personal information.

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
