# Database and Normalization Requirements

PostgreSQL is the approved database. Future core transactional entities must be modeled in Third Normal
Form (3NF).

## Required Properties

- Define primary keys and enforce foreign keys and referential integrity.
- Use appropriate PostgreSQL data types and meaningful unique constraints.
- Separate unrelated entities and prevent unnecessary data duplication.
- Add indexes only for justified query patterns.
- Preserve historical transaction integrity with explicit audit or historical models where approved.
- Use transactions for concurrent appointment, queue, and transaction operations.
- Prevent duplicate active queue entries and conflicting appointment reservations.
- Use version-controlled Prisma migrations for approved schema changes.
- Use parameterized queries for raw SQL.
- Apply consistent table, column, and index naming conventions.
- Store timestamps consistently and display date/time in the appropriate Philippine time zone.

## Phase 00 Boundaries

Do not create an ERD, production tables, models, migrations, or database resets during this phase.
Prisma configuration may exist, but schema relationships and clinic entities require explicit approval.

The application must eventually use a dedicated restricted database account instead of the
`postgres` administrator account. Document any intentional denormalization and its justification
before implementation.
