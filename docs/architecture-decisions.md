# Architecture Decision Register

## Existing approved decisions

| ID     | Decision                                                                                   | Status   |
| ------ | ------------------------------------------------------------------------------------------ | -------- |
| AD-001 | React, Vite, JavaScript/JSX, Tailwind CSS, shadcn/ui conventions, React Router, and Lucide | Approved |
| AD-002 | Node.js, Express, JavaScript ES modules, REST API, and Prisma                              | Approved |
| AD-003 | PostgreSQL and a modular monolith                                                          | Approved |
| AD-004 | Public Queue Viewer is not an authentication role                                          | Approved |
| AD-005 | Patient category is separate from authorization role                                       | Approved |
| AD-006 | Administrative visit records exclude detailed clinical data                                | Approved |

## Proposed technical decisions

| ID      | Proposed choice                                                                             | Rationale                             | Status   |
| ------- | ------------------------------------------------------------------------------------------- | ------------------------------------- | -------- |
| PTD-001 | Use `/api/v1` REST route prefixes                                                           | Stable versioned external contract    | Proposed |
| PTD-002 | Use opaque UUIDs for public references and internal integer or UUID surrogate keys          | Avoids exposing operational sequences | Proposed |
| PTD-003 | Use an optimistic-lock version field or conditional update for queue and capacity mutations | Prevent lost updates                  | Proposed |
| PTD-004 | Use Socket.IO rooms isolated by user, service, and public-display scope                     | Limits realtime disclosure            | Proposed |
| PTD-005 | Use server-managed credential sessions, with secure, HTTP-only cookies                      | Avoid browser-managed secrets         | Proposed |
| PTD-006 | Use a modular monolith with feature modules and thin routes                                 | Fits the stack and project size       | Proposed |
| PTD-007 | Use queued notification rows and in-app polling or Socket.IO delivery                       | Provides auditable fallback           | Proposed |

## Configurable policies

| ID     | Policy                       | Boundary                                         |
| ------ | ---------------------------- | ------------------------------------------------ |
| CP-001 | Admission modes and capacity | Configurable per service and operating day       |
| CP-002 | Appointment review mode      | Automatic or manual per service as approved      |
| CP-003 | Notification thresholds      | Configurable within approved channels and events |
| CP-004 | Reporting periods            | Configurable within authorized aggregate scopes  |

## Phase 02 provisional development baseline

The following 24 decisions have received **user approval of technical direction**. This approval establishes
the development baseline only; it does not approve actual UDM clinic procedures or institutional policies.

| Decision | User-approved technical direction                                                                | Remaining dimension                                                   |
| -------- | ------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------- |
| PD-001   | Configurable clinic services, schedules and admission policies                                   | Exact institutional service catalogue and procedures                  |
| PD-002   | Qualified personnel-directed urgent cases, optional queue interruption and controlled resumption | Institutional urgent/emergency policy and exact referral instructions |
| PD-003   | Manual credential inspection, actual identifier retention, and permanent namespace-scoped uniqueness without reassignment; no directory integration | Credential-status lifecycle and verification actor relationship; this system policy does not verify UDM administrative policy |
| PD-004   | Administrator-assisted recovery with verification and audit                                      | Exact recovery channel and implementation detail                      |
| PD-005   | Explicit multiple-role assignments with controlled switching                                     | Final role combinations and UI behavior                               |
| PD-006   | Separate directory, registration and account lifecycles                                          | Exact status values and configuration                                 |
| PD-007   | Standardized appointment lifecycle separate from queue and visit lifecycles                      | Exact status values and transition policy                             |
| PD-008   | Configurable pending reservation expiration                                                      | Exact expiration duration                                             |
| PD-009   | Configurable cancellation/reschedule deadlines and atomic replacement                            | Exact deadlines and staff override policy                             |
| PD-010   | Flexible mixed queue with stable walk-in order, arrival windows and audited priority changes     | Exact ordering, tie-breaking and priority classes                     |
| PD-011   | Configurable capacity allocation per service                                                     | Exact reserve or formula values                                       |
| PD-012   | Configurable virtual arrival deadlines and mandatory physical verification                       | Exact deadline and service policy                                     |
| PD-013   | Staff recall, configurable expiration and historical preservation                                | Exact recall window and terminal states                               |
| PD-014   | Opaque, revocable, time-limited, single-use QR passes                                            | Exact pass lifetime and implementation token format                   |
| PD-015   | Historical median plus current queue conditions for waiting estimates                            | Exact rolling window and weighting                                    |
| PD-016   | Configurable minimum historical sample threshold                                                 | Exact threshold and display rounding                                  |
| PD-017   | Granular configurable personnel permission templates                                             | Approved institutional role privileges                                |
| PD-018   | Consolidated clinic and system administration under Clinic Administrator                         | Exact permission and scope matrix                                     |
| PD-019   | Event-based in-app/browser notifications and preferences                                         | Exact reminder thresholds and channel policy                          |
| PD-020   | Aggregate waiting, arrival, queue, utilization and peak-period metrics                           | Exact metric formulas and reporting definitions                       |
| PD-021   | Daily, weekly, monthly and custom reports with scoped access                                     | Exact access matrix and period limits                                 |
| PD-022   | Deactivation with historical preservation; later retention/disposal policy                       | Institutional retention, deletion and anonymization periods           |
| PD-023   | Measurable development performance targets                                                       | Target values and testing acceptance thresholds                       |
| PD-024   | HTTPS, secure cookies, restricted origins and secure-context production configuration            | Hosting details and exact environment values                          |

## Pending decisions

The authoritative identifiers remain PD-001 through PD-024 in
[scope and limitations](./requirements/scope-and-limitations.md). No pending value is silently finalized.

Newly identified decisions should be added only after it is clear that they alter architecture.
