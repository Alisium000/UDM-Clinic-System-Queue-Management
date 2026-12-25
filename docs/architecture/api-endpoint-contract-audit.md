# Proposed API Endpoint Contract Audit

The catalog is an implementation proposal only. The count below includes individual HTTP operations
from the [REST API design](./api-design.md), not resource groups.

## Endpoint inventory

After the targeted audit, the catalog contains **58 proposed endpoint operations**:

| Area | Count | Endpoints |
| --- | --- | --- |
| Authentication | 5 | Login, logout, session, recovery, recovery confirmation |
| Registration | 4 | Registration create/get/decision/activation |
| Directory | 4 | Directory list/create/import/update |
| Accounts | 3 | Account list/status/profile |
| Services | 6 | Service list/create/update/schedules/schedule-exception |
| Appointments | 6 | Availability, create, get, cancel, reschedule, check-in |
| Queues | 10 | Current queue, physical/virtual join, call/skip/recall/complete/priority/pause/resume |
| Check-in | 3 | Pass issue, QR, manual |
| Urgent | 3 | Create, update, complete |
| Notifications | 4 | List, read, get preferences, put preferences |
| Visits | 4 | Create, get, mine, authorized |
| Administration | 3 | List permissions, personnel permissions, administrator privileges |
| Reports | 2 | Congestion report, audit log |
| Public queue | 1 | Public queue snapshot |

The category sum is 58.

## Contract matrix

The request/response contracts inherit the shared JSON and error conventions in
[API design](./api-design.md). `S` means active session; `P` means patient ownership; `SP` means
service-scoped personnel; `CA` means clinic administrator; `SA` means super administrator.
`Tx` means required atomic database transaction or conditional update.

| Method and path | Purpose | Auth/permission | Request | Success | Validation and errors | Tx | FR/UC | Realtime |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| POST `/auth/login` | Authenticate and create session | Public | Credentials | Session identity and portal scope | 400, 401, 423, 429 | Yes | FR-001 to 004; UC-001 | Session invalidation only |
| POST `/auth/logout` | Revoke current session | S | CSRF/session context | 204 | 401, 403 | Yes | FR-001/085; UC-001 | None |
| GET `/auth/session` | Retrieve current authorized session | S | None | Account, roles, permission and portal scope | 401 | No | FR-001 to 004; UC-001 | None |
| POST `/auth/recovery` | Begin approved recovery process | Public | Verified identity/request data | Generic pending response | 400, 429 | Yes | FR-001/PD-004; UC-001 | None |
| POST `/auth/recovery/confirm` | Confirm approved recovery | Public/token challenge | Recovery challenge | Generic success and session policy | 400, 401, 410, 429 | Yes | FR-001/PD-004; UC-001 | Session |
| POST `/registrations` | Submit registration | Public | Identity and request fields | Registration pending result | 400,409,429 | Yes | FR-005/009/012; UC-002 | Optional |
| GET `/registrations/:id` | View registration outcome | S/ownership or CA | ID | Registration status | 403,404 | No | FR-009/012; UC-002/003 | None |
| POST `/registrations/:id/decision` | Approve or reject | CA | Decision and reason | Approved/rejected status | 400,403,409,404 | Yes | FR-010/012; UC-003 | Registration status |
| POST `/registrations/:id/activate` | Activate reviewed registration | CA | Identity confirmation and status | Activated account state | 400,403,409,404 | Yes | FR-010/011/PD-006; UC-003/004 | Account status |
| GET `/directory/records` | Search authorized directory | CA | Filters/pagination | Directory record page | 403,400 | No | FR-006/008; UC-038 | None |
| POST `/directory/records` | Create directory record | CA | Identity fields | Created record | 400,409,403 | Yes | FR-006/007; UC-038 | None |
| POST `/directory/import` | Import approved directory batch | CA | Validated import file/batch | Import summary | 400,413,409,403 | Yes | FR-008/PD-003; UC-038 | None |
| PATCH `/directory/records/:id` | Update directory record | CA | Allowed fields and version | Updated record | 400,409,403,404 | Yes | FR-007/012; UC-038 | None |
| GET `/accounts` | Search accounts within scope | CA | Filters/pagination | Account page | 403,400 | No | FR-011/085; UC-005/039 | None |
| PATCH `/accounts/:id/status` | Suspend/reactivate account | CA | Status and reason | Updated status | 400,403,409,404 | Yes | FR-011/085; UC-004/005 | Session |
| PATCH `/accounts/:id/profile` | Update permitted account profile | P or CA | Allowed profile fields | Updated profile | 400,403,409,404 | Yes | FR-011/012; UC-005 | Account update |
| GET `/services` | List services | S/public as permitted | Filters | Service list | 400,401 | No | FR-014/019; UC-006/007 | None |
| POST `/services` | Create service | CA | Service fields | Created service | 400,403,409 | Yes | FR-014/015; UC-007 | Service update |
| PATCH `/services/:id` | Update or disable service | CA | Version and allowed fields | Updated service | 400,403,409,404 | Yes | FR-015/020; UC-007/043 | Service update |
| GET `/services/:id/schedules` | Retrieve schedule | S | Date range | Schedules/exceptions | 403,404,400 | No | FR-016/018; UC-006/008 | None |
| PUT `/services/:id/schedules` | Replace recurring schedule | CA | Schedule entries/version | Updated schedule | 400,403,409,404 | Yes | FR-016/018; UC-008/043 | Schedule update |
| POST `/services/:id/schedule-exceptions` | Add closure/holiday/break exception | CA | Date/time/type/reason/version | Created exception | 400,403,409,404 | Yes | FR-018/020; UC-008/043 | Schedule update |
| GET `/appointments/availability` | View server-validated availability | P | Service/date filters | Slot availability | 400,403,404 | No | FR-021/030; UC-010 | None |
| POST `/appointments` | Create appointment | P | Service/slot/reference fields | Appointment status/reference | 400,409,403,404 | Yes | FR-022/029/031; UC-011 | appointment.status.changed |
| GET `/appointments/:id` | Get appointment | P ownership or SP/CA | ID | Appointment | 403,404 | No | FR-028; UC-016 | None |
| POST `/appointments/:id/cancel` | Cancel appointment | P ownership or SP | Cancellation reason/version | Cancelled state | 400,403,409,404 | Yes | FR-025; UC-013 | appointment.status.changed |
| POST `/appointments/:id/reschedule` | Reschedule atomically | P ownership or SP | Replacement slot/version | Original/replacement state | 400,409,403,404 | Yes | FR-025/031; UC-013 | appointment.status.changed |
| POST `/appointments/:id/check-in` | Check in eligible appointment | SP | Arrival verification | Checked-in state | 400,409,403,404 | Yes | FR-026/061/063; UC-014 | appointment.status.changed |
| GET `/queues/:serviceId/current` | Get authorized service queue | SP or P | Service scope | Queue and authorized fields | 403,404 | No | FR-032/035/038; UC-019 | None |
| POST `/services/:serviceId/walk-ins/physical` | Register physical walk-in | SP | Patient/service/arrival fields | Queue entry | 400,409,403,404 | Yes | FR-032/044/046; UC-017 | queue.entry.changed |
| POST `/services/:serviceId/walk-ins/virtual` | Register virtual walk-in | P | Service and eligibility | Queue entry/estimate | 400,409,403,404 | Yes | FR-045/047; UC-018 | queue.entry.changed |
| POST `/queue-entries/:id/call` | Call and advance queue | SP | Version/service scope | Called state | 400,409,403,404 | Yes | FR-036/038; UC-021 | queue.called |
| POST `/queue-entries/:id/skip` | Skip entry | SP | Reason/version | Skipped state | 400,409,403,404 | Yes | FR-037/050; UC-022 | queue.entry.changed |
| POST `/queue-entries/:id/recall` | Recall entry | SP | Version | Recalled state | 400,409,403,404 | Yes | FR-037; UC-022 | queue.entry.changed |
| POST `/queue-entries/:id/complete` | Complete entry | SP | Completion/version | Completed state | 400,409,403,404 | Yes | FR-037/099; UC-022/036 | queue.entry.changed |
| POST `/queue-entries/:id/priority` | Adjust priority | SP explicit permission | Priority/reason/version | Updated priority | 400,403,409,404 | Yes | FR-041; UC-024 | queue.entry.changed |
| POST `/queues/:serviceId/pause` | Pause routine queue | SP | Reason/version | Paused queue | 400,409,403,404 | Yes | FR-039; UC-023 | queue.paused |
| POST `/queues/:serviceId/resume` | Resume queue | SP | Version | Active queue | 400,409,403,404 | Yes | FR-039; UC-023 | queue.resumed |
| POST `/check-in/passes` | Issue opaque pass | P | Eligible target/version | Pass presentation data | 400,409,403,404 | Yes | FR-058/064; UC-030 | None |
| POST `/check-in/qr` | Consume QR pass | SP | Opaque pass and identity verification | Checked-in state | 400,401,403,409,410,404 | Yes | FR-059 to 064; UC-031 | appointment.status.changed/queue.entry.changed |
| POST `/check-in/manual` | Consume manual reference | SP | Reference and verification | Checked-in state | 400,409,403,404 | Yes | FR-061/063; UC-032 | appointment.status.changed/queue.entry.changed |
| POST `/urgent-cases` | Register urgent administrative case | SP qualified | Minimal permitted fields | Urgent state/reference | 400,403,409 | Yes | FR-051/052/053; UC-027 | queue paused/interruption event |
| PATCH `/urgent-cases/:id` | Update urgent case | SP | Permitted fields/status | Updated case | 400,403,409,404 | Yes | FR-054/056/057; UC-028/029 | queue entry/service interruption |
| POST `/urgent-cases/:id/complete` | Complete urgent case | SP | Completion fields and status | Completed case | 400,409,403,404 | Yes | FR-054/057; UC-029 | queue.resumed |
| GET `/notifications` | Retrieve account notification history | S/ownership | Pagination/filter | Notification page | 401,403,400 | No | FR-088/089/091; UC-033/035 | Notification created |
| PATCH `/notifications/:id/read` | Mark notification read | S/ownership | Read status/version | Read state | 401,403,404,409 | Yes | FR-088/089; UC-033 | None |
| GET `/notification-preferences` | Retrieve preferences | S/ownership | None | Preference data | 401,403 | No | FR-090; UC-034 | None |
| PUT `/notification-preferences` | Update preferences | S/ownership | Channel/threshold values | Saved preferences | 400,401,403,409 | Yes | FR-090; UC-034 | None |
| POST `/visits` | Create or complete visit | SP | Account/service/general reason/status | Visit state/reference | 400,403,409,404 | Yes | FR-096 to 100; UC-036 | None |
| GET `/visits/:id` | Get authorized visit | P ownership, SP/CA scope | ID | Visit | 403,404 | No | FR-098/101; UC-037 | None |
| GET `/visits/mine` | Retrieve own visit history | P | Pagination/filter | Visit page | 401,400 | No | FR-028/101; UC-037 | None |
| GET `/visits/authorized` | Retrieve scoped visit history | SP/CA | Scope/filter | Visit page | 403,400 | No | FR-098/101; UC-037 | None |
| GET `/permissions` | List permissions/templates | CA | Scope/filter | Permission list | 403,400 | No | FR-080/081; UC-040 | None |
| PUT `/personnel/:id/permissions` | Assign/revoke permissions | CA | Permissions/service scopes/version | Updated assignments | 400,403,409,404 | Yes | FR-080 to 084; UC-041 | Permission change invalidates sessions |
| PUT `/administrators/:id/privileges` | Change administrator authority | SA | Privilege/version/reason | Updated administrator | 400,403,409,404 | Yes | FR-086/087; UC-042 | Session/permission |
| GET `/reports/congestion` | Retrieve aggregate congestion report | CA, authorized scope | Period/filter | Aggregates | 400,403 | No | FR-075 to 079; UC-046 | None |
| GET `/audit-logs` | Retrieve authorized audit history | CA/SA scoped | Filter/pagination | Audit page | 403,400 | No | FR-102 to 106; UC-045 | None |
| GET `/public/queue` | Retrieve privacy-safe public queue | Public | Service/queue scope | Queue number/service/delay only | 404,429 | No | FR-065 to 069; UC-025 | public.queue.changed |
