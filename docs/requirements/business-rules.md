# Business Rules

The following rules are approved high-level requirements only. Detailed lifecycle, timing, insertion,
permission, and calculation policies remain pending in [scope and limitations](./scope-and-limitations.md).
The development-only patient and shared-registration previews use fictional content and do not create
real clinic records.

| ID     | Rule                                                                                                  | Status   | Unresolved Detail                                    |
| ------ | ----------------------------------------------------------------------------------------------------- | -------- | ---------------------------------------------------- |
| BR-001 | All primary system users authenticate through one centralized interface and system.                   | Approved | Account recovery and session detail design           |
| BR-002 | Backend authorization, role checks, and resource ownership checks govern every protected operation.   | Approved | Detailed permission matrices                         |
| BR-003 | Patient category is separate from system roles and belongs to the durable Patient identity.             | Approved | Multi-role account behavior                          |
| BR-004 | Registration requests and registered accounts have distinct states; no official directory is integrated. | Approved | Registration and account lifecycle statuses          |
| BR-005 | An identity number or name alone is not sufficient proof of identity.                                 | Approved | University verification mechanism                    |
| BR-006 | Suspended accounts lose protected access and active authorization.                                    | Approved | Session revocation timing                            |
| BR-007 | Privileged role assignment is restricted to authorized authority levels.                              | Approved | Exact administrator boundaries                       |
| BR-008 | Admission modes are configurable per service and operating day.                                       | Approved | Within-day admission changes are not approved        |
| BR-009 | Appointment availability is validated against service windows and capacity.                           | Approved | Holding periods and expiration                       |
| BR-010 | Disabling a service does not delete historical records.                                               | Approved | Historical display and archival policy               |
| BR-011 | Accepted appointments receive unique references and must not conflict within approved capacity.       | Approved | Reservation, duplicate, and cancellation policies    |
| BR-012 | Appointment confirmation follows the service-level automatic or manual policy.                        | Approved | Manual review timing and ownership                   |
| BR-013 | Cancellation and rescheduling require authorized or patient action and preserve consistent history.   | Approved | Deadlines and restrictions                           |
| BR-014 | Appointments and queue entries remain logically distinct lifecycles.                                  | Approved | Status transitions and cross-links                   |
| BR-015 | No-show handling is a staff-authorized appointment outcome.                                           | Approved | Grace period and reuse policy                        |
| BR-016 | Each clinic service maintains an independent queue shared by appointment and walk-in entries.         | Approved | Queue insertion algorithm                            |
| BR-017 | Ordinary mixed-queue operation does not mandate alternating modes or reorder walk-ins arbitrarily.    | Approved | Detailed appointment insertion rules                 |
| BR-018 | Queue calling, recall, skipping, and advancement require authorized personnel action.                 | Approved | Skip and recall transitions                          |
| BR-019 | Real-time queue updates and public display updates exclude privileged operational fields.             | Approved | Reconnection and synchronization details             |
| BR-020 | Service configuration defines mixed appointment and walk-in capacity.                                 | Approved | Capacity allocation formulas                         |
| BR-021 | Priority adjustments require authorization and a recorded reason.                                     | Approved | Priority classes and tie-breaking                    |
| BR-022 | Waiting times are approximate ranges and never guaranteed consultation times.                         | Approved | Formula and fallback threshold                       |
| BR-023 | Duplicate active queue entries are prevented according to approved rules.                             | Approved | Detailed duplicate-entry policy                      |
| BR-024 | Physical visits require QR registration; virtual walk-ins require authenticated same-day eligibility. | Approved | Expiration and abandonment policy                    |
| BR-025 | Walk-in eligibility respects service status, admission mode, and capacity.                            | Approved | Exact capacity reserves                              |
| BR-026 | Virtual participation does not establish physical arrival.                                            | Approved | Check-in deadline                                    |
| BR-027 | Virtual reminders and expiration use approved notification and lifecycle policies.                    | Approved | Timing and position retention                        |
| BR-028 | Urgent case handling is personnel-directed, not automated diagnosis or triage.                        | Approved | Urgent qualification and emergency procedures        |
| BR-029 | Urgent administrative information may be completed after immediate care.                              | Approved | Required post-registration fields                    |
| BR-030 | Routine queue positions are preserved during authorized urgent interruptions.                         | Approved | Resumption and delay policy                          |
| BR-031 | QR check-in uses opaque, server-validated, expiring tokens.                                           | Approved | Token storage, expiration, and consumption           |
| BR-032 | A token is valid only for the matching eligible registration and physical verification process.       | Approved | Exact QR lifecycle                                   |
| BR-033 | Public queue displays expose only approved queue numbers and service or delay status.                 | Approved | Public display scope for future screens              |
| BR-034 | Waiting estimates use approved lightweight operational data and an insufficient-data fallback.        | Approved | Statistical formula and thresholds                   |
| BR-035 | Congestion analytics use appropriately aggregated operational data.                                   | Approved | Metric formulas and reporting periods                |
| BR-036 | Personnel permissions are granular, service-aware, and administrator-controlled.                      | Approved | Default permission templates                         |
| BR-037 | Sensitive permission changes are recorded in audit logs.                                              | Approved | Permission review and retention policy               |
| BR-038 | Clinic Administrator holds the approved clinic and system administration responsibilities.            | Approved | Exact administrative permission and scope boundaries |
| BR-039 | Approved notification events use in-app history and real-time delivery.                               | Approved | Event timing and notification thresholds             |
| BR-040 | Browser notification, in-app fallback, and secure-context limitations remain distinguished.           | Approved | Permission UX and secure-context configuration       |
| BR-041 | Administrative visit records exclude detailed clinical data.                                          | Approved | Retention and sensitive reason handling              |
| BR-042 | Audit records identify responsible accounts and approved operational actions.                         | Approved | Retention and access policy                          |
| BR-043 | Patient is the durable clinic identity and does not depend on an authentication account.              | Approved | Optional future account linkage                     |
| BR-044 | Patient categories are STUDENT, ADMISSION_APPLICANT, FACULTY, and UNIVERSITY_EMPLOYEE.                 | Approved | Category lifecycle and exact storage policy         |
| BR-045 | Authorized Clinic Personnel manually inspect university credentials and retain the actual university-issued identifier and affiliation category in `UniversityIdentity` after verification; no official directory/API verification is assumed. | Approved | Credential lifecycle and verification actor relationship |
| BR-046 | Applicant history smart-filter matches are staff-assisted and require manual identity confirmation.     | Approved | Admission-number storage and lookup policy           |
| BR-047 | Applicant-to-student changes preserve the Patient and append category history.                         | Approved | Responsible-actor reference and category-history details |
| BR-048 | Patient personal information includes required first name, last name, date of birth, sex, and contact number, with optional middle name, suffix, and email address. | Approved | None for the approved personal-information baseline |
| BR-049 | Patient personal information and university identifiers may support staff-assisted lookup but do not automatically confirm identity or merge Patients; personnel manually confirm reuse. | Approved | Staff confirmation process and search implementation details |
| BR-050 | Patient Sex records the value declared or documented during clinic registration for clinic recordkeeping, not gender identity. It is required; only `MALE` and `FEMALE` are permitted and stored uppercase. Clinic Personnel select the documented value before registration is completed; it is not inferred or defaulted. | Approved | Correction/audit implementation details |
| BR-051 | University-issued identifiers are permanently unique within their `UniversityIdentity.identityCategory` namespace. Once associated with a Patient, an identifier remains historically owned by that Patient and is never reassigned or transferred to another Patient. | Approved | This is system policy, not independently verified UDM administrative policy |

The public on-site form is opened with the clinic's shared QR. Students and non-student admission
applicants share a UDM-C sequence that resets each clinic day; every physical visit, including
follow-ups, requires a new registration and number. Students may use both workflows independently:
STU references identify online appointments and remain separate from physical queue numbers.
