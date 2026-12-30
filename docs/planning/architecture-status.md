# Architecture Stage Status

| Stage | Status | Inputs reviewed | Deliverables | Verification | Outstanding |
| --- | --- | --- | --- | --- | --- |
| 02.03 Business rules and workflows | Drafted | Actors, use cases, FR/BR/PD registers, scope | Workflow and cross-reference documents | Static consistency review | PD-001 through PD-024 |
| 02.04 Context diagram | Drafted | Approved actors and system boundary | PlantUML context diagram | Static source review | Visual rendering pending |
| 02.05 DFD Level 0 | Drafted | Context, use cases, workflows | PlantUML Level 0 diagram | Static source review | Visual rendering pending |
| 02.06 DFD Level 1 | Drafted | Level 0 and workflow boundaries | PlantUML Level 1 diagram | Static source review | Visual rendering pending |
| 02.07 Entity identification | Drafted | Workflows, requirements, use cases | Candidate entity document | Static ownership review | Cardinalities require approval |
| 02.08 Logical ERD | Drafted | Entity list and business rules | PlantUML logical ERD | Static relationship review | Visual rendering pending |
| 02.09 Normalization | Drafted | Logical design and normalization standards | 3NF reconciliation and functional dependencies | Static normalization review | Final implementation constraints pending |
| 02.10 Data dictionary | Drafted | Logical design and privacy standards | Proposed attribute and sensitivity dictionary | Static consistency review | Physical types require implementation approval |
| 02.11 API and system architecture | Drafted | Stack, use cases, security, privacy | System, API, realtime, and deployment documents | Static architecture review | Endpoint and deployment approval |
| 02.12 Architecture review | Drafted | Stages 02.03 through 02.11 | Traceability, scenario, and approval checklist | Static consistency review | User and institutional review |
| Phase 02 decision consolidation | Drafted for provisional freeze | PD-001 through PD-024; existing architecture artifacts | Technical direction, scenario reassessment and status reconciliation | Static consistency review | Institutional and exact-value approval remain |
| Phase 05.01 Patient data model proposal | Implementation prepared; database apply blocked | Patient categories and identity decisions | Patient/authentication contract and additive migration source | Contract emission and migration integrity passed; apply stopped because the application role lacks database-level CREATE | Obtain an approved migration role; apply and verify before treating Patient operations as live |

## Targeted audit correction status

| Audit area | Status | Deliverable |
| --- | --- | --- |
| Workflow coverage | Complete | 13-area workflow completeness audit |
| DFD balancing | Complete | Context, Level 0, Level 1 and data-store matrix |
| Focused ERDs | Complete | Identity, service, appointment/queue, and records/focus views |
| Normalization | Complete | Per-table candidate key and 1NF/2NF/3NF evidence |
| Data dictionary | Complete | 28 tables and 216 proposed attributes |
| API contracts | Complete | 58 proposed endpoint operations |
| Realtime | Complete | Seven event contracts with recipients and reconnection behavior |
| Scenario walkthroughs | Complete | 30 static scenarios |
| Traceability | Complete | Domain-level FR-to-verification chain |
| Pending decisions | Complete | User-facing PD-001 through PD-024 table |

## Phase 02 freeze status

Status: **Approved for provisional development only**.

- All 24 technical-direction decisions are preserved and marked approved for the development baseline.
- No institutional UDM clinic policy is marked approved.
- No exact configurable value is silently finalized.
- The six previously blocked scenarios are reassessed as conditionally supported unless institutional policy
  or exact configuration remains unresolved.
- Phase 02 remains subject to final institutional and production approval.

## Phase 03 readiness

Phase 03 — Visual Identity and Frontend Development Foundation can be planned without relying on
actual UDM clinic procedures because the approved baseline defines the UI, roles and system boundaries.
It must not begin until a separate implementation approval is given.

Remaining limitations affecting frontend design are:

- Institutional color palette and final visual identity.
- Exact service names and schedules.
- Exact queue labels and priority configuration.
- Exact notification thresholds.
- Exact waiting-estimate presentation.
- Final visual diagram rendering remains unverified.

Status classifications are documentation states only. No stage is user-approved merely because it is drafted.
