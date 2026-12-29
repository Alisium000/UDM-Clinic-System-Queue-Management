# Actors and Use Case Model

## Diagram Conventions

The use case model uses:

- Three approved primary human actors.
- One supporting human actor: Public Queue Viewer.
- A unified authentication use case rather than role-specific login use cases.
- Permission-dependent associations for clinic personnel and administrators.
- PlantUML `.puml` sources for maintainable UML use case diagrams.

Use cases do not represent workflows or implementation classes. Include relationships are reserved
for behavior necessarily incorporated by another use case. Extend relationships are omitted unless a
clear optional branch is justified. No actor or use case generalization is used.

## Diagram Index

| Diagram                     | Source                                                                          | Description                                                                      |
| --------------------------- | ------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| 01 Overall system           | [01-system-overview.puml](./diagrams/01-system-overview.puml)                   | Primary actors, system boundary, and representative goals.                       |
| 02 Patient portal           | [02-patient-portal.puml](./diagrams/02-patient-portal.puml)                     | Patient registration, appointments, walk-ins, QR pass, queue, and notifications. |
| 03 Clinic personnel         | [03-clinic-personnel.puml](./diagrams/03-clinic-personnel.puml)                 | Clinic operations, queue, urgent handling, records, and authorized information.  |
| 04 Administration portal    | [04-administration-portal.puml](./diagrams/04-administration-portal.puml)       | Clinic and system administration boundaries.                                     |
| 05 Queue and patient access | [05-queue-and-patient-access.puml](./diagrams/05-queue-and-patient-access.puml) | Appointment, walk-in, check-in, queue, urgent, and public-display relationships. |

The complete catalog is [use-case-catalog.md](./use-case-catalog.md). Actor classifications are in
[actors.md](./actors.md).

## Actor-to-Use-Case Access Matrix

| Use case domain / representative use cases | Patient | Clinic Personnel | Clinic Administrator | Public Queue Viewer |
| --- | --- | --- | --- | --- | --- |
| Unified authentication and portal access | Allowed | Allowed | Allowed | Not applicable |
| Registration and university identity | Allowed | Not applicable | Permission-dependent | Not applicable |
| Review or manage accounts | Restricted | Not applicable | Allowed within authorized scope | Not applicable |
| View services and schedules | Allowed | Permission-dependent | Allowed | Not applicable |
| Configure services and schedules | Not applicable | Not applicable | Allowed within authorized scope | Not applicable |
| View and book appointments | Allowed | Restricted | Restricted | Not applicable |
| Appointment operations | Restricted | Permission-dependent | Restricted | Not applicable |
| Physical/virtual walk-ins | Virtual only | Permission-dependent | Restricted | Not applicable |
| Public queue viewing | Not applicable | Not applicable | Not applicable | UC-025 only |
| QR and manual check-in | Pass only | Permission-dependent | Restricted | Not applicable |
| Notifications and preferences | Allowed | Allowed | Allowed | Not applicable |
| Administrative visit records | Personal history only | Permission-dependent | Restricted | Not applicable |
| Personnel permissions | Not applicable | No self-escalation | Allowed within authorized scope | Not applicable |
| Administrator accounts and privileges | Not applicable | Not applicable | Allowed within authorized scope | Not applicable |
| Audit and analytics | Not applicable | Permission-dependent operational scope | Allowed within authorized scope | Not applicable |

## Modeling Decisions

- Authentication and authorization are separate concepts. UC-001 authenticates; backend restrictions
  determine which use cases are permitted.
- The public queue display is an internal application interface, not an external actor.
- Public Queue Viewer is a supporting human actor with no account, registration, login, or
  privileged permissions.
- Clinic Administrator is the single administrative role and holds both clinic and system
  administration responsibilities, subject to approved permission and scope checks.
- Clinic personnel permission templates are represented only as authorization constraints, not actors.
- Mixed queue use cases preserve the flexible shared queue concept and do not model a strict
  appointment/walk-in alternating workflow.
- QR pass access, validation, and manual fallback are separate meaningful goals where approved.
- Urgent handling remains personnel-directed and contains no automated diagnosis or triage.
- No include or extend relationship is required for the current catalog; associations and catalog
  preconditions are sufficient.

## Requirements Traceability

The requirements-to-use-case index in [use-case-catalog.md](./use-case-catalog.md) and the grouped
traceability below cover the approved FR IDs. Use [functional requirements](./requirements/functional-requirements.md)
for the authoritative statements.

| FR Range         | Classification                                                      | Relevant Use Cases / Supporting Behavior                                |
| ---------------- | ------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| FR-001 to FR-004 | Direct                                                              | UC-001                                                                  |
| FR-005           | Direct                                                              | UC-002                                                                  |
| FR-006 to FR-008 | Direct                                                              | UC-038                                                                  |
| FR-009 to FR-012 | Direct                                                              | UC-002 to UC-005                                                        |
| FR-013           | Direct                                                              | UC-039, UC-042                                                          |
| FR-014 to FR-020 | Direct                                                              | UC-006 to UC-009, UC-043                                                |
| FR-021 to FR-031 | Direct; FR-030/FR-031 server constraints                            | UC-010 to UC-016                                                        |
| FR-032 to FR-041 | Direct; FR-043 supporting constraint                                | UC-017, UC-019, UC-021 to UC-024                                        |
| FR-042           | Direct                                                              | UC-020                                                                  |
| FR-044 to FR-050 | Direct; FR-050 lifecycle pending                                    | UC-017, UC-018, UC-026                                                  |
| FR-051 to FR-057 | Direct; FR-053/FR-056 constraints                                   | UC-027 to UC-029                                                        |
| FR-058 to FR-064 | Direct; FR-058 to FR-060/FR-062/FR-064 supporting security behavior | UC-030 to UC-032                                                        |
| FR-065 to FR-069 | Direct                                                              | UC-025                                                                  |
| FR-070 to FR-074 | Supporting calculation; direct presentation                         | UC-020                                                                  |
| FR-075 to FR-079 | Direct                                                              | UC-046                                                                  |
| FR-080 to FR-087 | Direct                                                              | UC-039 to UC-045                                                        |
| FR-088 to FR-095 | Direct                                                              | UC-033 to UC-035                                                        |
| FR-096 to FR-101 | Direct; FR-100 supporting privacy constraint                        | UC-036, UC-037                                                          |
| FR-102 to FR-106 | Supporting audit behavior                                           | UC-045 plus audit preconditions across UC-003, UC-004, UC-041 to UC-043 |

Non-functional requirements constrain affected use cases: authentication and authorization
(NFR-001 to NFR-013), privacy (NFR-014 to NFR-019), performance and reliability
(NFR-020 to NFR-036), usability (NFR-037 to NFR-043), maintainability (NFR-044 to NFR-047), and
database/deployment constraints (NFR-048 to NFR-053).
