# DFD Balancing Matrix

This matrix performs static consistency review only. It does not claim PlantUML visual rendering.

## External entity consistency

| Actor or viewer      | Context | Level 0   | Level 1                   | Status   |
| -------------------- | ------- | --------- | ------------------------- | -------- |
| Patient              | ACT-001 | Patient   | 1.1-1.4, 2.4-2.8, 3.3-3.4 | Complete |
| Clinic Personnel     | ACT-002 | Personnel | 2.4-2.7, 3.3              | Complete |
| Clinic Administrator | ACT-003 | Admin     | 1.3-1.4, 2.1-2.3, 3.1-3.6 | Complete |
| Public Queue Viewer  | ACT-004 | Public    | 2.8                       | Complete |

## Context to Level 0 balancing

| Context exchange                                              | Level 0 process     | Result                                                  |
| ------------------------------------------------------------- | ------------------- | ------------------------------------------------------- |
| Patient registration and login                                | 1.0, 2.0            | Login and registration remain separate in Level 0.      |
| Patient appointments                                          | 4.0                 | Balanced.                                               |
| Patient virtual walk-in and queue status                      | 5.0, 7.0            | Balanced.                                               |
| Patient QR pass                                               | 6.0                 | Balanced.                                               |
| Patient notifications                                         | 8.0                 | Balanced.                                               |
| Personnel operational actions                                 | 4.0, 5.0, 6.0, 9.0  | Balanced.                                               |
| Clinic and system administrator account/config/report actions | 2.0, 3.0, 9.0, 10.0 | Balanced.                                               |
| Public queue display                                          | 7.0, 11.0           | Public status and realtime distribution are decomposed. |

## Level 0 to Level 1 parent balance

| Level 0 process                            | Level 1 children                                                                       | Data-store coverage                                              | Status   |
| ------------------------------------------ | -------------------------------------------------------------------------------------- | ---------------------------------------------------------------- | -------- |
| 1.0 Identity and Access                    | 1.1 Authenticate, 1.2 Submit Registration, 1.3 Review Registration, 1.4 Account Status | D1, D2                                                           | Complete |
| 2.0 Directory and Registration             | 1.2, 1.3, 3.1                                                                          | D1, D2                                                           | Complete |
| 3.0 Service and Schedule                   | 2.1 Service, 2.2 Schedule, 2.3 Capacity                                                | D3                                                               | Complete |
| 4.0 Appointment                            | 2.4                                                                                    | D3, D4                                                           | Complete |
| 5.0 Queue and Walk-in                      | 2.5                                                                                    | D3, D5                                                           | Complete |
| 6.0 Check-in and Urgent                    | 2.6, 2.7                                                                               | D4, D5, D6                                                       | Complete |
| 7.0 Waiting and Public Status              | 2.8                                                                                    | D5, realtime 3.7                                                 | Complete |
| 8.0 Notification                           | 3.4                                                                                    | D7                                                               | Complete |
| 9.0 Visits and Reporting                   | 3.3, 3.5                                                                               | D4, D5, D6                                                       | Complete |
| 10.0 Administration, Permissions and Audit | 3.2, 3.6                                                                               | D1, D6                                                           | Complete |
| 11.0 Realtime Distribution                 | 3.7                                                                                    | Receives committed state, does not authoritatively persist state | Complete |

## Logical data store consistency

| Store                    | Level 0 meaning                         | Level 1 entities                                                          | Status   |
| ------------------------ | --------------------------------------- | ------------------------------------------------------------------------- | -------- |
| D1 Identity and Accounts | Account and registration state          | Account, Role, Permission, Session, RegistrationRequest                   | Complete |
| D2 Patient Identity      | Central patient identity and credential evidence | Patient, UniversityIdentity, PatientCategoryHistory                 | Phase 05.01 proposed |
| D3 Clinic Operations     | Service, schedules and capacity         | ClinicService, ServiceSchedule, ScheduleException, AdmissionConfiguration | Complete |
| D4 Appointments          | Appointment state                       | Appointment, status history, slot                                         | Complete |
| D5 Queue and Walk-ins    | Queue state                             | Queue, QueueEntry, QueueStatusHistory, priority history, check-in         | Complete |
| D6 Visits and Audit      | Administrative and accountability state | UrgentAdministrativeCase, AdministrativeVisit, AuditLog                   | Complete |
| D7 Notifications         | Notification history                    | Notification, NotificationPreference                                      | Complete |

## Process numbering

- Level 0 processes use unique identifiers `1.0` through `11.0`.
- Level 1 processes use hierarchical identifiers `1.x`, `2.x`, `3.x` with no reused process identifier.
- Realtime distribution is an infrastructure process; it does not replace PostgreSQL as the source of truth.

## Static consistency findings

1. Level 0 process 2.0 Directory and Registration and Level 1 process 3.1 Manage Directory are correctly related.
2. Level 0 process 11.0 Realtime Distribution is represented by Level 1 3.7 Publish Realtime Update.
3. No patient name or identifier is shown to the public viewer.
4. Level 1 check-in reads both appointment and queue stores, consistent with the separate lifecycles.
5. Notification preferences are an account-owned side of D7 and are not modeled as public DFD stores.
