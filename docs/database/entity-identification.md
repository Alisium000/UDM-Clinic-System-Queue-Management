# Database Entity Identification

The entities below are proposed logical entities for a future approved implementation. They do not
represent created Prisma models or database tables.

## Identity and authorization

| Entity                    | Purpose                                                                   | Key ownership                      |
| ------------------------- | ------------------------------------------------------------------------- | ---------------------------------- |
| Account                   | Server authentication identity and account status                         | Credential and authorization state |
| Patient                  | Durable central clinic identity and approved minimum personal information independent of authentication | Clinic patient identity |
| UniversityIdentity       | Actual university-issued identifier retained for a patient after manual credential verification | External identity reference and verification |
| PatientCategoryHistory   | Append-only patient category transition record                           | Category continuity                 |
| RegistrationRequest       | Future account registration outcome and review state                      | Account registration process        |
| Role                      | Named authorization role: Patient, Clinic Personnel, Clinic Administrator | Role boundary                      |
| AccountRole               | Account-to-role assignment and assignment accountability                  | Authorization role assignment      |
| Permission                | Granular named action or operation                                        | Permission definition              |
| PermissionAssignment      | User, permission, and optional service scope                              | Authorization assignment           |
| AccountSession            | Server-managed active session                                             | Session lifecycle                  |

## Clinic operations

| Entity                 | Purpose                                                     | Key ownership                      |
| ---------------------- | ----------------------------------------------------------- | ---------------------------------- |
| ClinicService          | Configurable service offered by the clinic                  | Service identity and enabled state |
| ServiceSchedule        | Operating day and hour configuration                        | Service availability               |
| ScheduleException      | Holiday, closure, break, or exceptional schedule period     | Schedule exception                 |
| AdmissionConfiguration | Admission mode and capacity configuration for a service day | Capacity policy                    |

## Appointments

| Entity                   | Purpose                                                       | Key ownership                    |
| ------------------------ | ------------------------------------------------------------- | -------------------------------- |
| Appointment              | One advance booking lifecycle                                 | Appointment reference and status |
| AppointmentStatusHistory | Appointment transition audit                                  | Historical state                 |
| AppointmentSlot          | Server-calculated or configured appointment availability slot | Slot capacity                    |

## Queue and check-in

| Entity              | Purpose                                          | Key ownership                     |
| ------------------- | ------------------------------------------------ | --------------------------------- |
| Queue               | Independent service queue for an operating day   | Queue lifecycle                   |
| QueueEntry          | Mixed appointment or walk-in position            | Entry status, type, and position  |
| QueueStatusHistory  | Queue transition audit                           | Historical state                  |
| QueuePriorityChange | Priority adjustment and reason                   | Accountability                    |
| CheckInPass         | Opaque, expiring, consumable pass                | Token metadata, not the raw token |
| CheckInEvent        | One-time successful or rejected check-in outcome | Verification event                |

## Urgent cases and visits

| Entity                   | Purpose                                       | Key ownership                |
| ------------------------ | --------------------------------------------- | ---------------------------- |
| UrgentAdministrativeCase | Personnel-directed urgent administrative case | Urgent action state          |
| AdministrativeVisit      | Administrative-only completed visit           | Permitted operational record |

## Communication and administration

| Entity                   | Purpose                                       | Key ownership                   |
| ------------------------ | --------------------------------------------- | ------------------------------- |
| Notification             | Account-specific in-app notification          | Authorized event and read state |
| NotificationPreference   | Supported per-account channel preference      | Preference state                |
| AuditLog                 | Responsible account and operational action    | Accountability                  |
| CongestionMetricSnapshot | Authorized aggregate operational measurements | Reporting input                 |

## Ownership and duplication prevention

- Patient identity is owned once by `Patient`; UniversityIdentity and category history reference it.
- Patient name components, date of birth, sex, contact number, and optional email are stored on Patient;
  names are assembled for display rather than duplicated as a full-name field.
- UniversityIdentity stores the actual student, faculty, or employee identifier from the credential
  after authorized Clinic Personnel manually inspect it; it does not merely record presentation.
- The UniversityIdentity identifier is an external reference, not a replacement for the Patient UUID.
  It is confidential and must not be duplicated into Patient or public queue records.
- No external university directory/API is assumed. Decision 03 makes each university identifier
  permanently unique within its `identityCategory` namespace; retain historical ownership and never
  reassign or transfer an identifier to another Patient. The proposed composite constraint applies to
  all retained records, not only active credentials. This is system policy and does not verify UDM's
  administrative identifier policy.
- Account credentials and authorization state are owned by `Account` and permission entities.
- Appointment state is owned by `Appointment`; queue state is owned by `QueueEntry`.
- Public queue data is derived and must not create patient names or identifiers in public projection entities.
- Historical transitions use status-history entities rather than duplicating live status into reporting tables.
- Account, patient, directory, appointment, queue, and visit relationships use stable foreign keys.
