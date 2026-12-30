# Integrated Architecture Traceability

The traceability chain is evaluated by domain. The requirement set is not artificially mapped; an
architecture support link is recorded only where an approved use case, entity, or operation exists.

| Domain | FR -> UC -> BR | Workflow | DFD | Entities | API/permission | Scenario |
| --- | --- | --- | --- | --- | --- | --- |
| Authentication | FR-001 to FR-004 -> UC-001 -> BR-001/002/006 | Authentication | 1.1, D1 | Account, Role, Session | Session/login/logout; account status and ownership | 4, 23, 28 |
| Registration | FR-005 to FR-013 -> UC-002 to UC-005 -> BR-003 to BR-007 | Registration | 1.2/1.3/1.4, D1/D2 | Directory, Request, Account, Profile | Registration and account actions; clinic-admin role | 1, 2, 3 |
| Services | FR-014 to FR-020 -> UC-006 to UC-009 -> BR-008 to BR-010 | Services | 2.1/2.2/2.3, D3 | Service, Schedule, Exception, Admission, Slot | Service/schedule/capacity operations | 21, 27 |
| Appointments | FR-021 to FR-031 -> UC-010 to UC-016 -> BR-009 to BR-015 | Appointment | 2.4, D3/D4 | Appointment, Slot, History | Availability/book/cancel/reschedule/check-in | 6 to 9, 15 |
| Queue/walk-ins | FR-032 to FR-057 -> UC-017 to UC-026 -> BR-016 to BR-030 | Walk-in and queue | 2.5/2.6/2.7/2.8, D5 | Queue, Entry, History, Priority | Walk-in and queue actions; service permission | 10 to 20 |
| QR check-in | FR-058 to FR-064 -> UC-030 to UC-032 -> BR-031/032 | QR/manual check-in | 2.6, D4/D5 | CheckInPass, CheckInEvent | QR/manual operations | 11, 13, 14 |
| Public/estimate | FR-065 to FR-074 -> UC-019/020/025 -> BR-019/022/033/034 | Queue and public status | 2.8/3.7, D5 | QueueEntry and derived projection | Public and authorized status operations | 24, 25 |
| Notifications | FR-088 to FR-095 -> UC-033 to UC-035 -> BR-039/040 | Notifications | 3.4, D7 | Notification, Preference | Notification and preference operations | 25, 26 |
| Visit records | FR-096 to FR-101 -> UC-036/037 -> BR-041 | Visit completion | 3.3, D6 | AdministrativeVisit | Visit create/history; staff scope | 22, 23 |
| Administration | FR-080 to FR-087, FR-102 to FR-106 -> UC-038 to UC-045 -> BR-036 to BR-042 | Account/permission/admin | 3.1/3.2/3.6, D1/D6 | Account, Role, Permission, AuditLog | Personnel/admin/permission/audit operations | 5, 28 |
| Analytics | FR-075 to FR-079 -> UC-046 -> BR-035 | Reporting | 3.5, D4/D5/D6 | CongestionMetricSnapshot | Authorized aggregate report | 30 |

## Genuine gaps

- Technical directions are approved for PD-001 through PD-024, but exact values remain pending.
- Manual university credential inspection and permanent namespace-scoped identifier uniqueness without
  reassignment are resolved system decisions in PD-003; credential-status lifecycle, actor/account
  linkage, and account activation details remain unresolved in PD-003/PD-004/PD-006.
- Exact queue insertion, tie-breaking and priority classes remain pending in PD-010.
- Appointment reservation and rescheduling configuration remains pending in PD-008 and PD-009.
- Exact waiting formula parameters and metric definitions remain pending in PD-015 and PD-020.
- Institutional retention and exact audit retention remain pending in PD-022.

## Justified exceptions

- Public queue displays have no patient account ownership requirement.
- Some urgent and emergency details are intentionally unverified rather than fabricated.
- NFR coverage is a cross-cutting constraint, not a separate use-case requirement.
