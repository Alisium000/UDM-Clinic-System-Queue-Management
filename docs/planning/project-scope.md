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

- The Prisma 8.0.1 contract workflow and read-only PostgreSQL 18.7 connection to `udm_clinic_db` as
  `udm_clinic_app` are verified. No application tables exist in `public`.
- The approved Authentication and Patient foundation has source code and an additive migration plan.
  The migration was not applied: the application role lacks the database-level CREATE privilege
  required by the migration tool. No roles or permissions were changed.
- Authentication and Patient operations must not be treated as live until an approved migration role
  is available, the migration is applied, and database-backed verification passes. Fictional frontend
  previews remain separate and provide no security controls.

## Approval Rule

Implement and verify one approved phase at a time. Stop for review before the next phase.
