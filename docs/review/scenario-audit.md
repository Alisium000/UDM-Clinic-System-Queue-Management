# 30-Scenario Architecture Walkthrough Audit

These are static documentation walkthroughs, not executed tests.

| # | Scenario | Requirements and support | Expected behavior | Gaps/dependencies | Status |
| --- | --- | --- | --- | --- | --- |
| 1 | Eligible student registration with matching directory record | FR-005 to FR-010; UC-002/003; BR-003/004 | Match one directory record, review/activate under policy, prevent duplicate account. | Identity activation mechanism unresolved. | Conditionally supported |
| 2 | Registration requiring manual review | FR-009/010/012; UC-002/003 | Missing/conflicting identity becomes pending review; only clinic admin decides. | PD-003/006. | Conditionally supported |
| 3 | Duplicate account prevention | FR-012; UC-002/005; BR-004/005 | Unique active identity and pending conflict constraints prevent unintended duplicate accounts. | Exact namespace/key policy pending. | Conditionally supported |
| 4 | Suspended account attempting access | FR-011/085; UC-001/004; BR-006 | Credentials may validate but protected access and sessions are rejected. | PD-006 session revocation timing. | Logically supported |
| 5 | Unauthorized personnel restricted action | FR-080 to FR-084; UC-041; BR-036/037 | Server rejects role, service, permission and ownership mismatch; audit sensitive attempt. | PD-017/018. | Conditionally supported |
| 6 | Two patients book final slot | FR-030/031; UC-011; BR-009/011 | Transaction reserves once; one succeeds and other receives capacity conflict. | Exact reservation and retry policy under PD-008. | Conditionally supported |
| 7 | Appointment approval and rejection | FR-023/024; UC-012 | Personnel decisions are scoped and auditable; approved patient receives status. | PD-007. | Conditionally supported |
| 8 | Appointment cancellation releasing capacity | FR-025; UC-013; BR-013 | Authorized cancellation updates state atomically and releases only eligible capacity. | PD-009. | Conditionally supported |
| 9 | Failed rescheduling preserving original | FR-025/029/031; UC-013 | Replacement slot is secured before original transition; failure leaves original unchanged. | PD-009. | Logically supported |
| 10 | Physical walk-in registration | FR-032/044/046; UC-017 | Authorized personnel verify eligibility and create one queue entry. | PD-010/011/013. | Conditionally supported |
| 11 | Virtual walk-in with verified physical arrival | FR-045/048/061/063; UC-018/031 | Virtual entry transitions to checked-in only after physical identity/arrival verification. | PD-012/014. | Conditionally supported |
| 12 | Virtual walk-in missed arrival deadline | FR-050; UC-026; BR-027 | Entry follows approved expired/abandoned state and preserves history. | PD-012/013 technical direction approved; exact deadline remains configurable. | Conditionally supported |
| 13 | Duplicate QR scan | FR-059/060/062/064; UC-031; BR-031/032 | Second scan is rejected atomically through pass consumption and idempotent outcome. | PD-014. | Conditionally supported |
| 14 | Invalid QR pass with manual fallback | FR-059/063/064; UC-031/032 | Invalid pass is rejected; authorized manual reference follows same identity safeguards. | PD-014. | Conditionally supported |
| 15 | Appointment holder enters mixed queue | FR-016/032/043; UC-014/017/019 | Appointment remains separate, but one eligible queue entry is associated by reference. | PD-007/010/011. | Conditionally supported |
| 16 | Preservation of walk-in relative order | FR-032/034/043; UC-019/021 | Routine walk-ins retain stable relative order unless authorized priority or policy changes them. | PD-010 technical direction approved; exact tie-breaking remains configurable. | Conditionally supported |
| 17 | Two personnel call next simultaneously | FR-036/038/043; UC-021; BR-018 | Database transaction or conditional state update allows one caller to advance once. | PD-010 tie-breaking. | Conditionally supported |
| 18 | Authorized queue priority adjustment | FR-041; UC-024; BR-021 | Permission and reason are required; state and audit/history are updated. | PD-010 approved; priority classes remain implementation/configuration values. | Conditionally supported |
| 19 | Urgent case requires routine interruption | FR-051/055/056; UC-027/028; BR-028/030 | Qualified personnel may interrupt and preserve routine entries; no automated severity decision. | PD-002 technical direction approved; actual emergency and interruption policy remains institutional. | Conditionally supported |
| 20 | Resumption of routine operations | FR-057; UC-028/029 | Routine queue resumes in preserved order and affected status is updated/audited. | PD-002 technical direction approved; institutional resumption procedure remains unverified. | Conditionally supported |
| 21 | Temporary clinic service closure | FR-018/019/020; UC-008/023/043; BR-008/010 | Closed service denies new admissions without deleting historical records; queue pause remains distinct. | PD-001. | Conditionally supported |
| 22 | Administrative visit completion | FR-096 to FR-100; UC-036; BR-041 | Authorized personnel record general permitted facts and complete; no clinical notes. | PD-022. | Conditionally supported |
| 23 | Unauthorized access to another patient's history | FR-028/101; UC-037; BR-002 | Ownership and role checks reject patient cross-access; authorized staff scope applies. | PD-018. | Logically supported |
| 24 | Public queue display privacy | FR-065 to FR-069; UC-025; BR-033 | Public payload contains only queue number, service and delay status. | No unresolved privacy fields. | Logically supported |
| 25 | Socket.IO reconnection after missed updates | FR-038/091/094; UC-035; BR-039 | Initial REST snapshot restores state; missed events remain detected by authoritative reload. | Exact transport implementation pending. | Conditionally supported |
| 26 | Browser notification permission denied | FR-090/091/094/095; UC-034/035; BR-040 | In-app notification remains; browser delivery is omitted or retried without false success. | PD-019/024. | Conditionally supported |
| 27 | Service deactivation preserving historical records | FR-015/020; UC-007/043; BR-010 | Service becomes disabled; appointments, queues and visits remain historical and readable as authorized. | PD-001/022. | Conditionally supported |
| 28 | Administrator unauthorized privilege escalation | FR-086/087; UC-042; BR-038 | Clinic admin cannot assign super-admin role; server audit and reject. | PD-018. | Logically supported |
| 29 | Transaction failure and rollback | FR-031/043/059/102; UC-011/021/031/045 | One database transaction prevents partial appointment, queue, pass or audit state. | Implementation semantics need approval. | Conditionally supported |
| 30 | Reporting from completed operational records | FR-075 to FR-079; UC-046; BR-035 | Reports aggregate completed records under the approved metric and period families. | PD-020/021 technical direction approved; exact formulas and access matrix remain pending. | Conditionally supported |
