# Use Case Catalog

Use case IDs are stable and action-oriented. Internal validation, authorization, and database
constraints are recorded in preconditions or authorization restrictions rather than as separate
user-goal use cases.

## Domain A — Authentication and Registration

| ID | Name | Primary Actor | Goal / Brief Description | Preconditions | Outcome | Authorization / Pending Decisions | Related FR / BR / PD |
| --- | --- | --- | --- | --- | --- | --- | --- |
| UC-001 | Authenticate and Access Portal | All primary actors | Log in through the unified interface and reach an authorized portal. | Valid or invalid credentials are available. | An authorized session reaches the permitted portal. | Backend authorization is always enforced. PD-004, PD-005. | FR-001 to FR-004; BR-001, BR-002 |
| UC-002 | Register and Verify University Identity | Patient | Submit and verify identity through an existing university record or review path. | Applicant is outside the approved protected account scope. | Identity request is submitted or resolved for review. | Duplicate/conflicting identities require review. PD-003, PD-006. | FR-005, FR-009, FR-012; BR-003 to BR-005 |
| UC-003 | Review Registration Request | Clinic Administrator | Approve or reject a registration request with an auditable outcome. | Request requires review. | Request outcome is recorded and communicated. | Clinic-administrator authority only. PD-006. | FR-010, FR-012; BR-004 |
| UC-004 | Manage Account Status | Clinic Administrator | Activate, suspend, or reactivate an account. | Actor is authorized and target account exists. | Status change takes effect and is audited. | Suspended accounts lose protected access. PD-006. | FR-011, FR-085; BR-006 |
| UC-005 | Manage Patient Accounts | Clinic Administrator | Maintain patient account information and authorized account actions. | Actor is authorized. | Approved account changes are persisted. | Patients cannot administer other patients. PD-006. | FR-011, FR-012, FR-085; BR-004, BR-006 |

## Domain B — Clinic Services and Scheduling

| ID | Name | Primary Actor | Goal / Brief Description | Preconditions | Outcome | Authorization / Pending Decisions | Related FR / BR / PD |
| --- | --- | --- | --- | --- | --- | --- | --- |
| UC-006 | View Clinic Services and Schedules | Patient | View eligible clinic services and configured operating schedules. | User is authenticated. | Available services and schedules are readable. | Sensitive operational fields are excluded. PD-001. | FR-014, FR-016, FR-019 |
| UC-007 | Configure Clinic Service | Clinic Administrator | Create or update a clinic service and enabled status. | Actor has clinic-administration authority. | Service configuration is persisted without erasing history. | Service changes are auditable. PD-001. | FR-014, FR-015, FR-020; BR-008, BR-010 |
| UC-008 | Configure Service Operating Schedule | Clinic Administrator | Configure operating days, hours, breaks, holidays, and closures. | Actor is authorized for the service. | Availability rules are updated. | Changes do not redefine unresolved institutional procedures. PD-001. | FR-016, FR-018; BR-009 |
| UC-009 | Configure Admission Capacity and Modes | Clinic Administrator | Configure appointment windows, admission modes, reserves, and mixed capacity. | Service exists and actor is authorized. | Capacity and admission settings are persisted. | Final formulas and allocation remain unresolved. PD-011. | FR-017, FR-019, FR-040; BR-008, BR-020 |

## Domain C — Appointment Management

| ID | Name | Primary Actor | Goal / Brief Description | Preconditions | Outcome | Authorization / Pending Decisions | Related FR / BR / PD |
| --- | --- | --- | --- | --- | --- | --- | --- |
| UC-010 | View Appointment Availability | Patient | View eligible slots under current service and capacity rules. | Patient is authenticated and service is available. | Approximate availability is presented. | Server revalidation is required. PD-008. | FR-021, FR-030 |
| UC-011 | Book Appointment | Patient | Create an advance appointment for an available slot. | Slot and patient eligibility are valid. | Accepted booking receives unique reference and approval state. | Manual or automatic confirmation remains policy-dependent. PD-007 to PD-009. | FR-022, FR-023, FR-029 to FR-031; BR-009, BR-011 |
| UC-012 | Review Appointment | Clinic Personnel | Confirm or reject an appointment requiring manual review. | Authorized personnel and pending appointment exist. | Review decision is persisted and communicated. | Service and permission scope apply. PD-007. | FR-023, FR-024; BR-012 |
| UC-013 | Cancel or Reschedule Appointment | Patient / Clinic Personnel | Change or remove an eligible appointment consistently. | Actor is authorized and policy permits change. | State and capacity are updated consistently. | Final deadlines remain pending. PD-009. | FR-025; BR-013 |
| UC-014 | Check In Appointment | Clinic Personnel | Move an eligible appointment into the check-in state. | Appointment is eligible and arrival is verified. | Appointment is checked in. | QR or manual reference process may supply fallback context. PD-007, PD-014. | FR-026, FR-061, FR-063 |
| UC-015 | Complete or Record Appointment No-Show | Clinic Personnel | Complete or mark an eligible appointment as no-show. | Authorized personnel and appointment exist. | Consistent outcome and history are preserved. | PD-013. | FR-026, FR-027; BR-015 |
| UC-016 | View Appointment History | Patient / Clinic Personnel | View authorized appointment history. | Actor is authenticated and authorized. | Relevant history is displayed. | Patients only receive their own records. | FR-028 |

## Domain D — Walk-in and Queue Management

| ID | Name | Primary Actor | Goal / Brief Description | Preconditions | Outcome | Authorization / Pending Decisions | Related FR / BR / PD |
| --- | --- | --- | --- | --- | --- | --- | --- |
| UC-017 | Register Physical Walk-in | Clinic Personnel | Add an arriving eligible patient to an available service queue. | Staff permission and service availability exist. | Physical walk-in entry is created or access is denied. | PD-010 to PD-013. | FR-032, FR-044, FR-046 |
| UC-018 | Register Virtual Walk-in | Patient | Join an eligible same-day virtual walk-in queue. | Authentication, same-day availability, and admission mode allow registration. | Registration and approximate queue estimate are returned. | Physical arrival is not established. PD-012. | FR-045 to FR-049; BR-024, BR-026, BR-027 |
| UC-019 | View Queue Status | Patient / Clinic Personnel | View authorized queue position or operational queue state. | Actor is authenticated and authorized. | Queue status is presented. | Public fields remain separate from privileged fields. PD-010. | FR-032 to FR-035, FR-038, FR-042 |
| UC-020 | View Waiting-Time Estimate | Patient / Clinic Personnel | View a clearly approximate waiting estimate. | An eligible queue state exists. | Approximate estimate or insufficient-data fallback is shown. | Formula and threshold unresolved. PD-015, PD-016. | FR-042, FR-047, FR-070 to FR-074 |
| UC-021 | Call Next and Advance Queue | Clinic Personnel | Call and advance an authorized queue entry. | Staff permission and service queue are valid. | Queue entry is called and state advances audibly or visibly. | Service scope applies. PD-010, PD-013. | FR-036, FR-038; BR-018 |
| UC-022 | Recall, Skip, or Complete Queue Entry | Clinic Personnel | Perform an authorized queue-state action. | Actor is permitted for the service. | State and audit history are updated. | Skip and recall policies are pending. PD-013. | FR-037, FR-038 |
| UC-023 | Pause or Resume Queue | Clinic Personnel | Suspend or restore routine queue operations. | Actor is authorized for the service. | Queue status is updated and communicated. | PD-010. | FR-039, FR-038 |
| UC-024 | Adjust Queue Priority | Clinic Personnel | Change an eligible entry priority with a recorded reason. | Actor has explicit permission and entry is in scope. | Authorized priority change and audit reason are recorded. | Priority classes pending. PD-010. | FR-041; BR-021 |
| UC-025 | View Public Queue Status | Public Queue Viewer | View privacy-safe current and upcoming queue status. | The public display interface is available and the viewer needs no account or registration. | Approved public status is visible. | No authentication, registration, privileged permissions, names, identifiers, reasons, or medical fields. | FR-038, FR-065 to FR-069 |
| UC-026 | Handle Abandoned or Expired Virtual Walk-in | Clinic Personnel / Patient | Resolve virtual walk-in eligibility and status under approved rules. | A virtual registration becomes expired or abandoned. | State and history are updated consistently. | Lifecycle and deadlines unresolved. PD-012, PD-013. | FR-050; BR-027 |

## Domain E — Urgent Case Handling

| ID | Name | Primary Actor | Goal / Brief Description | Preconditions | Outcome | Authorization / Pending Decisions | Related FR / BR / PD |
| --- | --- | --- | --- | --- | --- | --- | --- |
| UC-027 | Register Urgent Case | Clinic Personnel | Create an urgent administrative case with minimal initial information. | Qualified authorized personnel are available. | Urgent case is registered without automated clinical triage. | Ordinary admission restrictions may be authorized to be bypassed. PD-002. | FR-051 to FR-053 |
| UC-028 | Interrupt Routine Queue for Urgent Case | Clinic Personnel | Interrupt routine calling while preserving routine positions. | Authorized urgent case exists. | Routine operations are interrupted and affected patients receive privacy-safe delay notification. | Resume procedure remains pending. PD-002. | FR-055 to FR-057; BR-030 |
| UC-029 | Complete Urgent Administrative Record | Clinic Personnel | Add permitted post-registration administrative information. | Urgent registration exists. | Required permitted fields and status are completed. | No clinical diagnoses or detailed medical data. PD-002. | FR-054 |

## Domain F — QR-Assisted Check-in

| ID | Name | Primary Actor | Goal / Brief Description | Preconditions | Outcome | Authorization / Pending Decisions | Related FR / BR / PD |
| --- | --- | --- | --- | --- | --- | --- | --- |
| UC-030 | Access QR Check-in Pass | Patient | View a check-in pass for an eligible appointment or queue registration. | Patient account and eligible registration exist. | Opaque QR pass is available. | Raw token and personal details are not exposed. PD-014. | FR-058, FR-064 |
| UC-031 | Check In by QR Pass | Clinic Personnel | Validate and consume an opaque pass after physical arrival and identity verification. | Matching eligible registration and authorized scanner operator exist. | Registration is checked in once. | Unknown, expired, consumed, and ineligible passes are rejected. PD-014. | FR-059 to FR-064; BR-031, BR-032 |
| UC-032 | Check In by Manual Reference | Clinic Personnel | Check in a patient using a valid booking or queue reference. | QR is unavailable and authorized personnel are present. | Registration is checked in once. | Same identity and duplicate protections apply. | FR-063, FR-061, FR-062 |

## Domain G — Notifications

| ID | Name | Primary Actor | Goal / Brief Description | Preconditions | Outcome | Authorization / Pending Decisions | Related FR / BR / PD |
| --- | --- | --- | --- | --- | --- | --- | --- |
| UC-033 | View Notification Center | Patient / Clinic Personnel / Clinic Administrator | View authorized notification history and read states. | User is authenticated. | Notification history and unread state are accurate. | | FR-088, FR-089 |
| UC-034 | Manage Notification Preferences | Patient / Clinic Personnel / Clinic Administrator | Configure supported notification preferences. | User is authenticated. | Permitted preferences are saved. | Final thresholds remain pending. PD-019. | FR-090 |
| UC-035 | Receive Approved Operational Notifications | All primary actors | Receive in-app or supported browser notification for an approved event. | Event is authorized and a delivery channel is available. | Authorized notification is delivered or falls back in-app. | No email, SMS, or background web push. PD-019, PD-024. | FR-091 to FR-095; BR-039, BR-040 |

## Domain H — Administrative Visit Records

| ID | Name | Primary Actor | Goal / Brief Description | Preconditions | Outcome | Authorization / Pending Decisions | Related FR / BR / PD |
| --- | --- | --- | --- | --- | --- | --- | --- |
| UC-036 | Create or Complete Administrative Visit Record | Clinic Personnel | Record permitted identity, service, general reason, status, and personnel information. | Authorized visit exists. | Administrative-only record is persisted. | No clinical data or detailed medical notes. PD-022. | FR-054, FR-096 to FR-100; BR-041 |
| UC-037 | View Authorized Visit History | Patient / Clinic Personnel / Clinic Administrator | View personal or authorized operational administrative visit history. | Actor is authenticated and access is authorized. | Relevant record is presented. | Patients receive only their own records; confidential fields remain restricted. | FR-028, FR-098, FR-101 |

## Domain I — Administration and Access Control

| ID | Name | Primary Actor | Goal / Brief Description | Preconditions | Outcome | Authorization / Pending Decisions | Related FR / BR / PD |
| --- | --- | --- | --- | --- | --- | --- | --- |
| UC-038 | Manage University Directory Records | Clinic Administrator | Create, review, or import authorized university directory records. | Actor is authorized and CSV or manual input is available. | Directory records are maintained without creating accounts. | PD-003. | FR-006 to FR-008, FR-012 |
| UC-039 | Manage Clinic Personnel Accounts | Clinic Administrator | Create or maintain authorized clinic personnel accounts. | Actor is authorized. | Personnel account status and association are maintained. | Account activation and lifecycle remain pending. PD-006, PD-017. | FR-011, FR-013, FR-080 |
| UC-040 | Manage Personnel Permission Templates | Clinic Administrator | Configure predefined or customized personnel permission templates. | Actor has clinic-administration authority. | Permission template is assigned only within permitted scope. | Default templates unresolved. PD-017. | FR-080 to FR-084 |
| UC-041 | Assign Service-Specific Personnel Permissions | Clinic Administrator | Assign granular personnel permissions and service restrictions. | Target personnel and service scopes exist. | Permission change is persisted and audited. | Personnel cannot self-escalate. PD-017, PD-018. | FR-080, FR-082 to FR-084; BR-036, BR-037 |
| UC-042 | Manage Administrator Accounts and Privileges | Super Administrator | Create or maintain authorized administrator accounts and administrator privileges. | Actor is an authorized super administrator. | Administrative account or privilege change is persisted and audited. | Clinic administrators cannot grant super-administrator privileges. PD-018. | FR-013, FR-086, FR-087; BR-038 |
| UC-043 | Manage Clinic-Level Settings | Clinic Administrator | Configure clinic services, schedules, admission settings, and authorized operational policies. | Actor is authorized. | Clinic setting changes are persisted and auditable. | This use case is constrained by service, capacity, and hierarchy requirements. | FR-014 to FR-020, FR-040, FR-102, FR-104 |
| UC-044 | Manage System-Wide Settings | Super Administrator | Configure authorized global security and system settings. | Super-administrator authorization exists. | Global setting change is persisted and audited. | PD-018, PD-024. | FR-086, FR-103 |
| UC-045 | Review Authorized Audit Records | Clinic Administrator / Super Administrator | View authorized audit information for administrative or system action. | Actor is authorized and audit scope exists. | Authorized read-only audit history is presented. | Audit mutations are prohibited. PD-022. | FR-102 to FR-106; BR-042 |

## Domain J — Reports and Analytics

| ID | Name | Primary Actor | Goal / Brief Description | Preconditions | Outcome | Authorization / Pending Decisions | Related FR / BR / PD |
| --- | --- | --- | --- | --- | --- | --- | --- |
| UC-046 | View Operational Congestion Analytics | Clinic Administrator | View approved historical and current clinic congestion patterns. | Actor is authorized and metrics are available. | Aggregated arrival, waiting, utilization, and congestion reports are shown. | No predictive or AI analytics. PD-020, PD-021. | FR-075 to FR-079; BR-035 |

## Supporting Behavior and Internal Constraints

The following requirements are not independent user goals. They constrain use cases, portal access,
validation, and implementation:

- FR-058 to FR-060, FR-062, FR-064, and FR-100: QR, duplicate prevention, and administrative-record constraints.
- FR-070 to FR-073: internal waiting-estimate calculation and fallback behavior.
- FR-029, FR-030, FR-043, FR-046, FR-051 to FR-053, FR-056, FR-057, FR-085, FR-094: supporting validation, authorization, audit, or notification constraints.
- FR-102 to FR-106: audit behavior supporting UC-003, UC-004, UC-041, UC-042, UC-043, UC-044, and UC-045.
- All NFRs: quality constraints that apply to affected actors and use cases rather than standalone use cases.
