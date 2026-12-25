# Pending Decision Review

This table preserves PD-001 through PD-024. The technical direction for all 24 decisions is approved for
a provisional development baseline. Institutional policies and exact configuration values remain unapproved.

Approval dimensions:

- **Technical direction:** Approved for provisional development.
- **Configurable policy:** Allowed but exact values remain pending.
- **Institutional verification:** Required where actual UDM policy is needed.
- **Implementation detail:** May be resolved during the implementation phase within the approved direction.

| ID | Unresolved question | Practical options | Recommended technical path | Rationale | Affected components | Blocks implementation? | Institutional verification? |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PD-001 | Which services and clinic procedures are offered? | Approved UDM service catalogue, schedule, exclusions | Configurable service and schedule entities | Avoids invented institutional facts | Services, schedules, queues, reports | Yes for official defaults | Yes |
| PD-002 | What urgent/emergency procedure applies? | Institutional referral, staff escalation, closed-clinic instruction | Personnel-directed case with pending referral text | Preserves safety without automated triage | Urgent workflow, queue interruption, notifications | Yes for operational urgent policy | Yes |
| PD-003 | How are university identities verified? | Preloaded directory match, controlled manual proof, future approved integration | Hybrid match plus clinic-admin review | Supports existing scope without assumed external API | Registration, directory, accounts | Yes for activation mechanism | Yes |
| PD-004 | What account recovery process applies? | Verified university channel, clinic-admin reset, approved identity challenge | Clinic-admin-controlled recovery after institutional decision | Avoids insecure public reset | Authentication, sessions, audit | Yes for recovery endpoint | Institutional plus security approval |
| PD-005 | Can accounts hold multiple roles? | Single role, one active role, explicitly multiple roles | Explicit role assignments without automatic privilege | RBAC can support multi-role safely | AccountRole, portal routing | Yes for routing policy | Maybe |
| PD-006 | What registration/account lifecycle statuses exist? | Pending/matched/reviewed/active/suspended/reactivated | Separate directory, registration and account status | Avoids conflating records | Registration, account, sessions | Yes | Institutional and product approval |
| PD-007 | What appointment statuses and transitions apply? | Minimal status set, service-specific state machines | Keep appointment and queue lifecycles separate | Prevents premature implementation assumptions | Appointment, history, UI, API | Yes | Clinic validation |
| PD-008 | How are pending reservations held and expired? | No hold, timed hold, service-configured hold | Configurable hold only after policy approval | Concurrency needs an agreed rule | Slot, appointment, transaction | Yes | Clinic |
| PD-009 | What cancellation/rescheduling deadlines apply? | Service-configured deadlines, unlimited before visit, staff override | Atomic reschedule with replacement secured first | Prevents losing original booking | Appointment API, notifications | Yes | Clinic |
| PD-010 | What queue insertion and priority algorithm applies? | Arrival order, appointment window, configurable priority, tie classes | Flexible stable queue with configurable policy | Avoids rigid alternating sequence | QueueEntry, priority, public display | Yes | Clinic |
| PD-011 | How is mixed capacity allocated? | Fixed reserve, proportional allocation, dynamic availability | Configurable service/day capacity fields | Permits policy without invented default | AdmissionConfiguration, slots | Yes | Clinic |
| PD-012 | What virtual arrival deadline applies? | Configurable grace window, service-specific deadline | Pending service policy; never a fixed universal deadline | Avoids unsafe assumption | Virtual queue, notifications | Yes | Yes |
| PD-013 | How are skipped/no-show/abandoned entries handled? | Recall window, expiry, staff disposition | Preserve history and configurable terminal action | Prevents silent queue loss | Queue history, appointment no-show | Yes | Clinic |
| PD-014 | What QR pass lifetime and consumption policy applies? | Short fixed lifetime, appointment-window lifetime, revocable pass | Opaque hash, consumed once, server revalidation | QR cannot prove identity alone | CheckInPass, CheckInEvent | Yes | Security and clinic |
| PD-015 | What waiting estimate formula applies? | Historical median, moving average, queue-duration model | Explainable weighted or median approach | No AI and transparent limitations | Estimator, queue state | Yes for numbers | Clinic validation |
| PD-016 | What insufficient-data threshold applies? | Minimum observation count, confidence threshold, service/interval split | Insufficient-data fallback before estimates | Avoids misleading output | Estimation | Yes for estimates | Clinic |
| PD-017 | What personnel permission templates apply? | Approved physician/dentist/nurse/assistant/custom profiles | Configurable granular templates | Avoids assuming role privileges | PermissionAssignment | Yes | Yes |
| PD-018 | What exact administrative authority boundaries apply? | Clinic-only admin, super-admin only global, separated admin levels | Strict separation with server checks | Protects patient privacy | Admin roles, audit | Yes | Yes |
| PD-019 | What notification timing and thresholds apply? | Turn, call, delay and reminder thresholds | Configurable in-app and supported browser events | Prevents noisy or false delivery | Notification, preferences | Yes for timing | Clinic |
| PD-020 | What congestion metrics are authoritative? | Visits, waits, arrivals, utilization, peak periods | Use explicit aggregate definitions from source timestamps | Avoids inconsistent reports | CongestionSnapshot, reports | Yes for reporting formulas | Clinic |
| PD-021 | What reporting periods and access apply? | Daily/weekly/monthly, clinic/admin/super scopes | Authorized aggregate ranges | Protects minimum necessary disclosure | Reports, audit | Yes | Yes |
| PD-022 | What retention and disposal periods apply? | Institutionally approved schedule | Proposed operational deactivation then approved deletion/anonymization | No fabricated retention period | Audit, visits, account, history | Yes | Yes |
| PD-023 | What performance/capacity targets apply? | Institutionally measured targets | Benchmark after approval | Avoids false acceptance thresholds | System, database, deployment | Yes for acceptance targets | Maybe |
| PD-024 | What secure-context configuration applies? | Local HTTP exception, HTTPS production | HTTPS origin with secure cookies and restricted CORS | Browser notification and session requirements | Deployment, auth, realtime | Yes | Security/infrastructure |

## Consolidated approval status

| Dimension | Decision IDs | Status |
| --- | --- | --- |
| User-approved technical direction | PD-001 through PD-024 | Approved for provisional development; not institutional or final production approval |
| Configurable operational policy | PD-001, PD-008, PD-009, PD-011, PD-012, PD-013, PD-016, PD-019, PD-021, PD-023 | Exact values remain pending |
| Pending institutional verification | PD-001, PD-002, PD-003, PD-004, PD-006, PD-007, PD-009, PD-010, PD-011, PD-012, PD-013, PD-014, PD-015, PD-016, PD-017, PD-018, PD-019, PD-020, PD-021, PD-022 | Actual UDM clinic or university policy remains unapproved |
| Pending implementation detail | PD-004, PD-005, PD-006, PD-007, PD-014, PD-015, PD-016, PD-023, PD-024 | Technical implementation may be resolved within the approved direction |

Institutional verification is not assumed by this approval. The original identifiers, unresolved questions,
practical options and architecture impacts remain unchanged below.
