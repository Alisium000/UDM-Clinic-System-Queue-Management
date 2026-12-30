# Scope and Limitations

## Approved Scope

- A responsive web-based clinic appointment and queue management system.
- Eligible patient categories: students, admission applicants, faculty, and university employees.
- Category is separate from the three top-level authentication roles.
- Admission applicants may receive physical clinic services without student credentials or an account.
- The current patient portal preview demonstrates fiction only; it is not an applicant portal or role.
- Unified authentication and role-based portal interfaces.
- Staff-assisted Patient lookup and manual university credential verification.
- Dynamic clinic services, appointments, and mixed walk-in queues.
- Urgent case, QR check-in, public display, estimation, analytics, notification, visit-record, and audit
  modules.

## Explicit Exclusions

- External patient accounts, self-service portal access, and off-site registration.
- Full electronic medical records.
- Detailed clinical notes, diagnoses, prescriptions, full clinical histories, and attachments.
- Limited patient-facing administrative visit summaries using approved fields; these are not full
  medical records or detailed clinical notes.
- Payment and billing systems.
- Email notifications.
- SMS notifications.
- Background web push notifications.
- Native Android or iOS applications.
- Individual provider scheduling.
- AI-powered diagnosis or automated triage.
- Predictive analytics.
- Unapproved integrations and feature expansions.

## Academic and Institutional Assumptions

- The approved requirements describe academic-project scope, not verified institutional procedure.
- The shared clinic QR opens a public on-site registration form for UDM students and non-student
  admission applicants. Each physical visit, including a follow-up, requires a new registration and
  queue number from the shared UDM-C daily sequence. The frontend preview increments a local,
  in-memory sample sequence; it creates no account, queue entry, or record and provides no
  persistence or concurrency protection.
- Clinic services, professional responsibilities, operating procedures, and institutional policies require
  independent verification.
- The institution has not yet approved medical-service offerings or emergency procedures.
- Data protection preparation does not constitute legal or institutional compliance certification.

## Technical Limitations

- PostgreSQL and Prisma configuration may exist without approved models or database connectivity.
- Socket.IO is an approved planned integration, not an implemented subsystem.
- Browser notifications require support, user permission, and a secure context.
- Ordinary browser notifications cannot be assumed to work after the application is closed.
- Numerical performance and capacity targets remain undefined.
- Offline packaging and LAN production details are deferred.

## Privacy Limitations

- Data retention periods and disposal processes are unapproved.
- Institutional privacy notices and lawful processing arrangements remain unresolved.
- A public queue display must exclude names, identifiers, contact details, reasons, conditions, and
  confidential operational information.
- Fictional data must be used for development and testing.

## Deferred Implementation Decisions

| ID     | Pending Decision                                         | Relevant Requirement or Module                       | Next Phase                                      |
| ------ | -------------------------------------------------------- | ---------------------------------------------------- | ----------------------------------------------- |
| PD-001 | Actual UDM clinic service offerings and procedures       | Scope and dynamic services                           | Phase 02.03 business-rule design                |
| PD-002 | Institutional emergency contacts and referral procedures | Urgent case handling                                 | Institutional verification / later design       |
| PD-003 | UniversityIdentity credential-status lifecycle and verification actor relationship | Store the actual identifier after manual verification; Decision 03 requires permanent uniqueness within the identity namespace and prohibits reassignment. This is system policy, not verified UDM administrative policy. | Phase 05.01 identity model review / later implementation |
| PD-004 | Account recovery process                                 | Security and authentication                          | Phase 02.03 security design                     |
| PD-005 | Multi-role account behavior                              | Unified authentication                               | Phase 02.03 authorization design                |
| PD-006 | Registration and account lifecycle statuses              | Registration                                         | Phase 02.03 business-rule design                |
| PD-007 | Appointment status transitions                           | Appointments                                         | Phase 02.03 workflow design                     |
| PD-008 | Pending appointment capacity reservation and expiration  | Appointments                                         | Phase 02.03 business-rule design                |
| PD-009 | Cancellation and rescheduling policies                   | Appointments                                         | Phase 02.03 business-rule design                |
| PD-010 | Queue insertion and priority algorithms                  | Mixed queue                                          | Phase 02.03 business-rule design                |
| PD-011 | Walk-in and appointment capacity allocation              | Dynamic services and mixed queue                     | Phase 02.03 business-rule design                |
| PD-012 | Virtual walk-in check-in deadlines                       | Virtual walk-in                                      | Phase 02.03 workflow design                     |
| PD-013 | Skipped and no-show patient handling                     | Queue and appointments                               | Phase 02.03 workflow design                     |
| PD-014 | QR token expiration and consumption policy               | QR check-in                                          | Phase 02.03 security and workflow design        |
| PD-015 | Waiting-time estimation formula                          | Waiting-time estimation                              | Phase 02.03 / calculation design                |
| PD-016 | Waiting-time insufficient-data thresholds                | Waiting-time estimation                              | Phase 02.03 / calculation design                |
| PD-017 | Personnel permission-template defaults                   | Personnel permissions                                | Institutional validation / authorization design |
| PD-018 | Administrative authority boundaries                      | Clinic Administrator covers clinic and system duties | Authorization design and exact permission scope |
| PD-019 | Notification timing and thresholds                       | Notification system                                  | Workflow design                                 |
| PD-020 | Congestion reporting metric formulas                     | Analytics                                            | Phase 02.03 / reporting design                  |
| PD-021 | Reporting periods and access restrictions                | Analytics                                            | Reporting and authorization design              |
| PD-022 | Data retention and disposal periods                      | Privacy and audit                                    | Institutional approval                          |
| PD-023 | Measurable performance and capacity targets              | Performance                                          | Later approved acceptance testing               |
| PD-024 | Local and production secure-context configuration        | Security and browser notifications                   | Deployment design                               |

## Known Resolved and Unresolved Terminology

The documentation distinguishes:

- Patient category from system role.
- Directory record from registered account.
- Appointment entry from queue entry.
- Physical walk-in from virtual walk-in.
- Urgent staff action from automated triage.
- Administrative visit record from a full medical record.
- Browser notification from background web push.
- Approved requirement from proposed technical choice.
