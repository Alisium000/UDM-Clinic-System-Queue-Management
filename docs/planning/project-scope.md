# Project Scope

## Approved Purpose

Develop a modern, responsive web-based UDM Clinic Appointment and Queue Management System. Phase 00
is approved to establish project foundation, architecture, documentation, development configuration,
and database preparation.

## Approved Project Phases

- Phase 00: Project foundation and engineering standards — completed.
- Phase 01: Requirements planning — approved and frozen.
- Phase 02.01: Formal requirements documentation — work completed for user review.
- Phase 02.02: Actors and Use Case Diagram — work completed for user review; not yet approved.

- Phase 02.03 through 02.12: system and database architecture documentation — work drafted for user
  review and approved for a provisional development baseline. Institutional policies and exact
  configuration values remain pending.

Formal requirements are maintained in `docs/requirements/`. That documentation is the traceable
consolidation of Phase 01 decisions and distinguishes approved requirements from pending design
decisions.

## Future Proposed Modules

The following modules are proposals only and have not been implemented:

- Student appointment and queue interactions
- Clinic personnel workflows
- Administrator workflows
- Walk-in registration
- Digital queue assignments
- Clinic availability
- Notifications
- Visit records
- Administrative reports

## Explicit Phase 00 Boundaries

Do not implement authentication, appointments, queue management, database tables, or the final visual
identity. Do not invent clinic procedures, appointment rules, priority rules, or entity relationships.
No production schema, migration, or database reset is approved.

## Unresolved Decisions

- Institutional color palette
- Typography family
- Final visual identity
- Authentication and session policy
- Detailed role permissions
- Clinic operational procedures
- Database entity relationships
- Production hosting and deployment

## Database and authentication readiness

- The Prisma 8.0.1 contract workflow is available, but live PostgreSQL 18.7 connectivity still requires
  the developer to replace the local `DATABASE_URL` password placeholder.
- Authentication and authorization remain a separate approved implementation milestone. Fictional
  frontend demo sessions are previews only and must not provide security controls.
- Phase 05.01 - Patient Data Model / Patient Module remains blocked until database foundation and the
  separate Authentication and Authorization Foundation milestone are completed and approved.

## Approval Rule

Implement and verify one approved phase at a time. Stop for review before the next phase.
