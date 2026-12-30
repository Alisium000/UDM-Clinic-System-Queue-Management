# Functional Requirements

**Status:** Approved Phase 01 requirements. Acceptance criteria are testable at a high level and do
not resolve detailed business-rule design.

## FR-001 to FR-005: Unified Authentication

| ID     | Requirement                                                         | Actors                 | Priority | Status   | Acceptance Criteria                                                                        | Related Rules |
| ------ | ------------------------------------------------------------------- | ---------------------- | -------- | -------- | ------------------------------------------------------------------------------------------ | ------------- |
| FR-001 | Provide one centralized login interface for every system user.      | All users              | High     | Approved | A single login entry authenticates supported roles without role-specific login pages.      | BR-001        |
| FR-002 | Authenticate users through a common authentication system.          | All users              | High     | Approved | Valid credentials establish an authenticated session and invalid credentials are rejected. | BR-001        |
| FR-003 | Route authenticated users to an authorized portal interface.        | All users              | High     | Approved | Each user is routed only to portals permitted by their role and permissions.               | BR-002        |
| FR-004 | Enforce authorization on the backend for every protected operation. | All users              | High     | Approved | Direct API requests cannot bypass role, permission, or resource-ownership checks.          | BR-002        |
| FR-005 | Distinguish patient categories from system roles.                   | Patient, Administrator | High     | Approved | A patient's category is stored separately from the account's system role.                  | BR-003        |

## FR-006 to FR-013: Registration and Identity Verification

| ID     | Requirement                                                      | Actors                   | Priority | Status   | Acceptance Criteria                                                                          | Related Rules |
| ------ | ---------------------------------------------------------------- | ------------------------ | -------- | -------- | -------------------------------------------------------------------------------------------- | ------------- |
| FR-006 | Maintain a durable Patient identity independent of Account.      | Clinic personnel          | High     | Approved | Personnel can register and reuse a Patient without requiring an authentication account.       | BR-043        |
| FR-007 | Support the four approved patient categories.                     | Clinic personnel          | High     | Approved | Current category is STUDENT, ADMISSION_APPLICANT, FACULTY, or UNIVERSITY_EMPLOYEE.            | BR-044        |
| FR-008 | Record manual university credential verification.                 | Clinic personnel          | High     | Approved | Staff inspect presented credentials and record minimum identity and verification evidence.     | BR-045        |
| FR-009 | Support staff-assisted applicant lookup.                          | Clinic personnel          | High     | Approved | Personnel use an admission number or Patient History smart filter and manually confirm reuse. | BR-046        |
| FR-010 | Preserve applicant-to-student continuity.                         | Clinic personnel          | High     | Approved | The existing Patient is retained, receives a student identity, and gets category history.     | BR-047        |
| FR-011 | Support account activation, suspension, and reactivation.          | Clinic administrator     | High     | Approved | Authorized status changes affect subsequent access and are auditable.                         | BR-006        |
| FR-012 | Prevent automatic patient merging or duplicate identity assumptions. | All users, Administrator | High | Approved | Names and uncertain matches never trigger automatic merge or identity reuse.                 | BR-043, BR-046 |
| FR-013 | Restrict assignment of privileged roles.                         | Clinic administrator     | High     | Approved | Only an authorized Clinic Administrator can assign permitted roles and permissions.          | BR-007        |

## FR-014 to FR-020: Dynamic Clinic Services

| ID     | Requirement                                                                   | Actors        | Priority | Status   | Acceptance Criteria                                                                           | Related Rules |
| ------ | ----------------------------------------------------------------------------- | ------------- | -------- | -------- | --------------------------------------------------------------------------------------------- | ------------- |
| FR-014 | Allow authorized administrators to create and update clinic services.         | Administrator | High     | Approved | Authorized users can maintain service names and approved configuration fields.                | BR-008        |
| FR-015 | Allow administrators to enable or disable services.                           | Administrator | High     | Approved | A disabled service cannot accept new eligible registrations without removing history.         | BR-008        |
| FR-016 | Configure service operating days and hours.                                   | Administrator | High     | Approved | Availability is constrained by approved operating-day and operating-hour configuration.       | BR-008        |
| FR-017 | Configure appointment windows and capacities.                                 | Administrator | High     | Approved | Availability calculations use configured windows and capacity.                                | BR-009        |
| FR-018 | Configure breaks, holidays, and temporary closures.                           | Administrator | High     | Approved | Configured closures prevent normal availability and are visible to authorized workflows.      | BR-009        |
| FR-019 | Configure walk-in and appointment availability per service and operating day. | Administrator | High     | Approved | The configured admission mode determines whether eligible bookings or walk-ins are available. | BR-008        |
| FR-020 | Preserve historical records when a service is disabled.                       | Administrator | High     | Approved | Disabling a service does not erase prior appointments, visits, or queue history.              | BR-010        |

## FR-021 to FR-031: Appointments

| ID     | Requirement                                                                | Actors                    | Priority | Status   | Acceptance Criteria                                                                                                       | Related Rules |
| ------ | -------------------------------------------------------------------------- | ------------------------- | -------- | -------- | ------------------------------------------------------------------------------------------------------------------------- | ------------- |
| FR-021 | View available appointment slots.                                          | Patient                   | High     | Approved | The patient sees availability under current service, window, and capacity rules.                                          | BR-009        |
| FR-022 | Support advance appointment booking.                                       | Patient                   | High     | Approved | An eligible patient can create one booking for an available appointment window.                                           | BR-011        |
| FR-023 | Support configurable automatic or manual confirmation policies.            | Administrator, Patient    | High     | Approved | The service policy determines whether confirmation is immediate or requires personnel review.                             | BR-012        |
| FR-024 | Allow authorized personnel to confirm or reject appointments.              | Clinic personnel          | High     | Approved | A manual decision is persisted and communicated to the patient.                                                           | BR-012        |
| FR-025 | Support appointment cancellation and rescheduling.                         | Patient, Clinic personnel | High     | Approved | Cancellation or rescheduling produces a consistent state and releases or moves capacity only according to approved rules. | BR-013        |
| FR-026 | Support appointment check-in and completion.                               | Clinic personnel          | High     | Approved | Personnel can transition an eligible appointment into check-in and later completion.                                      | BR-014        |
| FR-027 | Support no-show handling.                                                  | Clinic personnel          | High     | Approved | Authorized personnel can record an appointment as no-show and preserve history.                                           | BR-015        |
| FR-028 | Provide appointment history.                                               | Patient, Clinic personnel | High     | Approved | Authorized users can view relevant appointment history for their role.                                                    | BR-014        |
| FR-029 | Generate unique booking references.                                        | Patient, Clinic personnel | High     | Approved | Every accepted appointment receives a unique reference for lookup and fallback check-in.                                  | BR-011        |
| FR-030 | Validate availability on the server.                                       | Patient, Clinic personnel | High     | Approved | Client availability is not sufficient; the server verifies eligibility and capacity.                                      | BR-009        |
| FR-031 | Prevent duplicate or conflicting bookings and safe concurrent overbooking. | Patient, Clinic personnel | High     | Approved | Concurrent valid requests cannot exceed capacity or create conflicting active appointments under approved business rules. | BR-011        |

## FR-032 to FR-043: Mixed Queue Management

| ID     | Requirement                                                                      | Actors                                    | Priority | Status   | Acceptance Criteria                                                                                              | Related Rules |
| ------ | -------------------------------------------------------------------------------- | ----------------------------------------- | -------- | -------- | ---------------------------------------------------------------------------------------------------------------- | ------------- |
| FR-032 | Maintain an independent queue per clinic service.                                | Clinic personnel                          | High     | Approved | Queue entries are associated with a service and do not transfer between services without action.                 | BR-016        |
| FR-033 | Share a service queue between appointment and walk-in patients.                  | Clinic personnel                          | High     | Approved | Eligible entries of both modes participate in the same service queue.                                            | BR-016        |
| FR-034 | Integrate appointments near their scheduled arrival windows flexibly.            | Clinic personnel                          | High     | Approved | Appointment eligibility does not require a fixed alternating queue pattern.                                      | BR-017        |
| FR-035 | Preserve relative walk-in order unless an authorized priority adjustment occurs. | Clinic personnel                          | High     | Approved | Ordinary operations do not reorder existing walk-in entries by mode or random selection.                         | BR-017        |
| FR-036 | Allow staff-controlled calling and queue advancement.                            | Clinic personnel                          | High     | Approved | Authorized staff can call and advance entries within their permitted service scope.                              | BR-018        |
| FR-037 | Support recall, skipping, and completion.                                        | Clinic personnel                          | High     | Approved | Each action produces an auditable queue state change and preserves history.                                      | BR-018        |
| FR-038 | Provide real-time queue updates.                                                 | Patient, Clinic personnel, Public display | High     | Approved | Authorized and public views receive timely queue-state changes without exposing restricted data.                 | BR-019        |
| FR-039 | Support queue pause and resume.                                                  | Clinic personnel                          | High     | Approved | Authorized staff can pause and resume queue operations with clear status feedback.                               | BR-019        |
| FR-040 | Configure appointment capacity and walk-in reserves.                             | Administrator                             | High     | Approved | Service configuration is used to evaluate mixed admission demand.                                                | BR-020        |
| FR-041 | Record authorized priority adjustments and reasons.                              | Clinic personnel                          | High     | Approved | A priority adjustment identifies the actor and reason and changes only authorized entries.                       | BR-021        |
| FR-042 | Display approximate waiting-time estimates.                                      | Patient, Clinic personnel                 | Medium   | Approved | Estimates are identified as approximate and do not promise exact consultation times.                             | BR-022        |
| FR-043 | Prevent duplicate active queue entries according to approved rules.              | Clinic personnel, System                  | High     | Approved | A patient cannot acquire an unintended duplicate active entry for the same service under the finalized rule set. | BR-023        |

## FR-044 to FR-050: Physical and Virtual Walk-ins

| ID     | Requirement                                                                                            | Actors                    | Priority | Status   | Acceptance Criteria                                                                                   | Related Rules |
| ------ | ------------------------------------------------------------------------------------------------------ | ------------------------- | -------- | -------- | ----------------------------------------------------------------------------------------------------- | ------------- |
| FR-044 | Provide public on-site registration via the shared clinic QR to UDM students and admission applicants. | Patient, on-site visitors | High     | Approved | Each physical visit is separately registered and receives a new number from the daily UDM-C sequence. | BR-024        |
| FR-045 | Allow eligible authenticated patients to join an available same-day virtual walk-in queue.             | Patient                   | High     | Approved | Virtual registration requires eligibility, same-day availability, and admission-mode allowance.       | BR-024        |
| FR-046 | Respect service availability and capacity for walk-ins.                                                | Patient, Clinic personnel | High     | Approved | Closed or unavailable services cannot accept new walk-ins.                                            | BR-025        |
| FR-047 | Provide queue and estimate information to virtual walk-ins.                                            | Patient                   | High     | Approved | Accepted patients receive queue confirmation and a clearly approximate wait estimate.                 | BR-022        |
| FR-048 | Require physical arrival verification before consultation.                                             | Clinic personnel          | High     | Approved | Virtual queue participation does not itself establish physical presence.                              | BR-026        |
| FR-049 | Send approaching-turn and check-in reminders.                                                          | Patient                   | Medium   | Approved | Eligible virtual and appointment patients receive approved reminder notifications.                    | BR-027        |
| FR-050 | Handle expired or abandoned virtual registrations by approved rules.                                   | Patient, Clinic personnel | High     | Approved | Expiration or abandonment follows an approved state transition and preserves history.                 | BR-027        |

## FR-051 to FR-057: Urgent Case Handling

| ID     | Requirement                                                                                            | Actors                          | Priority | Status   | Acceptance Criteria                                                                                                            | Related Rules |
| ------ | ------------------------------------------------------------------------------------------------------ | ------------------------------- | -------- | -------- | ------------------------------------------------------------------------------------------------------------------------------ | ------------- |
| FR-051 | Support dedicated urgent case registration.                                                            | Clinic personnel                | High     | Approved | Authorized personnel can create an urgent case with minimal initial administrative information.                                | BR-028        |
| FR-052 | Permit urgent cases to bypass ordinary admission restrictions when authorized personnel are available. | Clinic personnel                | High     | Approved | Urgent registration is not rejected solely by ordinary capacity or walk-in admission rules.                                    | BR-028        |
| FR-053 | Keep clinical urgency decisions with qualified personnel.                                              | Clinic personnel                | High     | Approved | The system provides no automated diagnosis or triage score.                                                                    | BR-028        |
| FR-054 | Support subsequent completion of administrative visit records.                                         | Clinic personnel                | High     | Approved | Initial urgent registration may remain incomplete only until necessary administrative fields are recorded according to policy. | BR-029        |
| FR-055 | Support authorized routine queue interruption.                                                         | Clinic personnel                | High     | Approved | Urgent handling can interrupt routine calling without clearing existing routine positions.                                     | BR-030        |
| FR-056 | Provide privacy-safe delay notifications for affected routines.                                        | Patient, Clinic personnel       | Medium   | Approved | Notifications explain a delay without exposing urgent case reasons or patient information.                                     | BR-030        |
| FR-057 | Record urgent case handling for audit review.                                                          | Clinic personnel, Administrator | High     | Approved | Urgent registration and interruption actions identify the responsible account and timestamp.                                   | BR-029        |

## FR-058 to FR-064: QR-Assisted Check-in

| ID     | Requirement                                                                 | Actors                   | Priority | Status   | Acceptance Criteria                                                                   | Related Rules |
| ------ | --------------------------------------------------------------------------- | ------------------------ | -------- | -------- | ------------------------------------------------------------------------------------- | ------------- |
| FR-058 | Generate secure opaque check-in tokens.                                     | System                   | High     | Approved | QR content contains no directly readable personal or medical information.             | BR-031        |
| FR-059 | Validate check-in tokens on the server.                                     | Clinic personnel, System | High     | Approved | The system rejects unknown, expired, consumed, or ineligible tokens.                  | BR-031        |
| FR-060 | Limit token use to the matching appointment or queue registration.          | System                   | High     | Approved | A token cannot check in an unrelated or ineligible registration.                      | BR-032        |
| FR-061 | Require physical arrival and identity verification by authorized personnel. | Clinic personnel         | High     | Approved | Token validation does not substitute for identity and physical-presence verification. | BR-032        |
| FR-062 | Prevent duplicate check-in.                                                 | Clinic personnel, System | High     | Approved | A consumed check-in cannot be applied twice to the same active registration.          | BR-032        |
| FR-063 | Support manual booking reference entry.                                     | Clinic personnel         | Medium   | Approved | A valid booking or queue reference can be used when QR scanning is unavailable.       | BR-031        |
| FR-064 | Invalidate tokens for cancelled or ineligible registrations.                | System                   | High     | Approved | A cancellation or ineligibility change prevents subsequent token consumption.         | BR-032        |

## FR-065 to FR-069: Public Queue Display

| ID     | Requirement                                                                   | Actors                 | Priority | Status   | Acceptance Criteria                                                     | Related Rules |
| ------ | ----------------------------------------------------------------------------- | ---------------------- | -------- | -------- | ----------------------------------------------------------------------- | ------------- |
| FR-065 | Display current and upcoming queue numbers.                                   | Public display         | High     | Approved | The display shows approved queue numbers and no patient names.          | BR-033        |
| FR-066 | Display service availability.                                                 | Public display         | Medium   | Approved | Open, paused, suspended, or closed status is visible where configured.  | BR-033        |
| FR-067 | Display privacy-safe delay and interruption announcements.                    | Public display         | Medium   | Approved | Announcements contain no patient identity or urgent-case reason.        | BR-033        |
| FR-068 | Update public display information in real time.                               | Public display, System | High     | Approved | Approved changes appear promptly through the authorized update channel. | BR-019        |
| FR-069 | Prevent public display exposure to privileged actions or confidential fields. | Public display         | High     | Approved | The display API exposes only approved public queue and status fields.   | BR-033        |

## FR-070 to FR-074: Waiting-Time Estimation

| ID     | Requirement                                                         | Actors                    | Priority | Status   | Acceptance Criteria                                                              | Related Rules |
| ------ | ------------------------------------------------------------------- | ------------------------- | -------- | -------- | -------------------------------------------------------------------------------- | ------------- |
| FR-070 | Estimate waiting time using recent completed consultation duration. | System                    | Medium   | Approved | Historical duration data is used only within the approved lightweight method.    | BR-034        |
| FR-071 | Account for current queue conditions and patients ahead.            | System                    | Medium   | Approved | A queue estimate reflects current eligible entries and service state.            | BR-034        |
| FR-072 | Account for service availability and unexpected interruptions.      | System                    | Medium   | Approved | Suspensions or delays are represented by the approved estimation behavior.       | BR-034        |
| FR-073 | Provide a fallback with insufficient historical data.               | System                    | Medium   | Approved | The system gives an understandable fallback without presenting a false estimate. | BR-034        |
| FR-074 | Identify estimates as approximate rather than guaranteed.           | Patient, Clinic personnel | Medium   | Approved | User-facing copy clearly labels waiting times as estimates.                      | BR-034        |

## FR-075 to FR-079: Congestion Analytics

| ID     | Requirement                                                            | Actors        | Priority | Status   | Acceptance Criteria                                                                                             | Related Rules |
| ------ | ---------------------------------------------------------------------- | ------------- | -------- | -------- | --------------------------------------------------------------------------------------------------------------- | ------------- |
| FR-075 | Provide authorized patient arrival volume analytics.                   | Administrator | Medium   | Approved | Authorized reports show aggregated arrival volume for approved periods.                                         | BR-035        |
| FR-076 | Provide peak operating-hour analytics.                                 | Administrator | Medium   | Approved | Authorized reports identify aggregated operating-period patterns.                                               | BR-035        |
| FR-077 | Report appointment and walk-in volume and completed visits.            | Administrator | Medium   | Approved | Reports distinguish approved registration modes and completed visit counts without exposing unnecessary detail. | BR-035        |
| FR-078 | Report waiting-time statistics and service utilization.                | Administrator | Medium   | Approved | Reports use aggregated operational data and approved metric definitions.                                        | BR-035        |
| FR-079 | Present clinic congestion patterns without predictive analytics or AI. | Administrator | Medium   | Approved | Reports summarize historical and current aggregated patterns only.                                              | BR-035        |

## FR-080 to FR-087: Permissions and Administration

| ID     | Requirement                                                                               | Actors                          | Priority | Status   | Acceptance Criteria                                                                         | Related Rules |
| ------ | ----------------------------------------------------------------------------------------- | ------------------------------- | -------- | -------- | ------------------------------------------------------------------------------------------- | ------------- |
| FR-080 | Use granular role-based access control for clinic personnel.                              | Administrator, Clinic personnel | High     | Approved | Backend authorization checks each protected action and resource scope.                      | BR-036        |
| FR-081 | Provide predefined personnel permission templates with customization.                     | Administrator                   | High     | Approved | Authorized administrators can assign or customize approved permission templates.            | BR-036        |
| FR-082 | Prevent personnel from granting themselves additional privileges.                         | Clinic personnel                | High     | Approved | Self-service privilege escalation is rejected.                                              | BR-036        |
| FR-083 | Audit sensitive personnel permission changes.                                             | Administrator                   | High     | Approved | Permission changes identify the actor, affected account, and change.                        | BR-037        |
| FR-084 | Support service-specific personnel access restrictions.                                   | Administrator, Clinic personnel | High     | Approved | Personnel cannot operate outside assigned services where restrictions apply.                | BR-036        |
| FR-085 | Revoke authorized access when an account is suspended.                                    | Administrator, System           | High     | Approved | Suspended accounts cannot perform protected actions or retain active sessions.              | BR-006        |
| FR-086 | Assign clinic and system administration responsibilities to Clinic Administrator.         | Clinic administrator            | High     | Approved | The Clinic Administrator role supports approved clinic and system administration functions. | BR-038        |
| FR-087 | Restrict administrator account and privilege changes to authorized Clinic Administrators. | Clinic administrator            | High     | Approved | Administrator account and privilege changes require authorization, scope checks, and audit. | BR-038        |

## FR-088 to FR-095: Notifications

| ID     | Requirement                                                                            | Actors                                   | Priority | Status   | Acceptance Criteria                                                                                  | Related Rules |
| ------ | -------------------------------------------------------------------------------------- | ---------------------------------------- | -------- | -------- | ---------------------------------------------------------------------------------------------------- | ------------- |
| FR-088 | Provide an in-app notification center.                                                 | Patient, Clinic personnel, Administrator | High     | Approved | Users can view notification history for authorized events.                                           | BR-039        |
| FR-089 | Provide unread notification counters and read states.                                  | Patient, Clinic personnel, Administrator | Medium   | Approved | Read and unread status is accurate to the authenticated account.                                     | BR-039        |
| FR-090 | Support notification preferences.                                                      | Patient, Clinic personnel, Administrator | Medium   | Approved | Authorized users can configure available notification preferences.                                   | BR-039        |
| FR-091 | Deliver approved real-time notifications through planned Socket.IO integration.        | All users                                | Medium   | Approved | Notification events use real-time delivery when an active connection is available.                   | BR-039        |
| FR-092 | Support browser notification permission handling.                                      | Patient                                  | Medium   | Approved | The system requests permission only from supported browser contexts and provides an in-app fallback. | BR-040        |
| FR-093 | Provide in-app fallback when browser notifications are unavailable.                    | Patient                                  | Medium   | Approved | Notification content remains visible in the notification center when browser notifications fail.     | BR-040        |
| FR-094 | Notify users of the approved registration, appointment, queue, and operational events. | All users                                | High     | Approved | Configured event triggers produce the appropriate authorized notification.                           | BR-039        |
| FR-095 | Exclude email, SMS, and background web push.                                           | All users                                | High     | Approved | No implemented requirement relies on excluded delivery channels.                                     | BR-040        |

## FR-096 to FR-101: Administrative Visit Records

| ID     | Requirement                                                             | Actors                          | Priority | Status   | Acceptance Criteria                                                                                             | Related Rules |
| ------ | ----------------------------------------------------------------------- | ------------------------------- | -------- | -------- | --------------------------------------------------------------------------------------------------------------- | ------------- |
| FR-096 | Record permitted administrative visit identity and service information. | Clinic personnel                | High     | Approved | Each record contains only approved identity and service fields necessary for administration.                    | BR-041        |
| FR-097 | Record general reason for visit.                                        | Clinic personnel                | Medium   | Approved | A general reason can be recorded without detailed clinical notes.                                               | BR-041        |
| FR-098 | Record visit date, appointments, queue history, and timestamps.         | Clinic personnel                | High     | Approved | Relevant administrative history is linked to the visit.                                                         | BR-041        |
| FR-099 | Record attending personnel and visit status.                            | Clinic personnel                | High     | Approved | The record identifies the authorized personnel associated with the visit and its status.                        | BR-041        |
| FR-100 | Prevent inclusion of detailed clinical records.                         | System                          | High     | Approved | Full clinical histories, detailed notes, diagnoses, prescriptions, and attachments are excluded. Summaries may show service, date, attending personnel, status, and a brief nonclinical summary. | BR-041        |
| FR-101 | Restrict sensitive visit-record access.                                 | Clinic personnel, Administrator | High     | Approved | Backend permissions and resource scope determine which authorized roles can view a record.                      | BR-041        |

## FR-102 to FR-106: Audit Logging

| ID     | Requirement                                                                              | Actors                          | Priority | Status   | Acceptance Criteria                                                                    | Related Rules |
| ------ | ---------------------------------------------------------------------------------------- | ------------------------------- | -------- | -------- | -------------------------------------------------------------------------------------- | ------------- |
| FR-102 | Record registration and account status actions.                                          | Administrator, System           | High     | Approved | Audit entries identify actor, action, timestamp, affected record, and required reason. | BR-042        |
| FR-103 | Record personnel and administrator privilege changes.                                    | Administrator, System           | High     | Approved | Sensitive privilege changes are immutable and attributable.                            | BR-042        |
| FR-104 | Record service, schedule, priority, and urgent-case actions.                             | Administrator, Clinic personnel | High     | Approved | Approved operational changes create attributable audit entries.                        | BR-042        |
| FR-105 | Prevent unauthorized modification of audit records.                                      | Administrator, System           | High     | Approved | Authorized audit operations are append-oriented and mutation attempts are denied.      | BR-042        |
| FR-106 | Exclude passwords, authentication secrets, raw tokens, and unnecessary sensitive values. | System                          | High     | Approved | Audit records contain no prohibited secret or raw check-in token values.               | BR-042        |
