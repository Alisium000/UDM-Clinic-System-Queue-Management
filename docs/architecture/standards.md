# Architecture and Engineering Standards

## Modular Architecture

The repository uses npm workspaces with separate `client/` and `server/` applications. Keep package
dependencies local to the workspace that owns them and define shared development commands at the root.

## Feature Organization

- Client code should be organized as assets, UI components, shared components, features, hooks,
  layouts, libraries, pages, routes, services, and styles.
- Server code should separate configuration, middleware, modules, utilities, application setup, and
  process startup.
- Feature modules should own their routes, validation, handlers, and supporting services.

## Responsibilities

- React components render interface state and handle accessible interactions.
- Services translate API calls and should not contain server authorization decisions.
- Express routes validate request shape and delegate to module services.
- Prisma models and migrations, when approved, represent persistent domain state.
- Configuration belongs outside reusable modules and must come from environment variables.

## Naming and Reuse

Use descriptive PascalCase component names, camelCase JavaScript identifiers, kebab-case route and
documentation files, and singular domain module names. Extract reusable components only when there is
a clear shared responsibility.

## API Architecture

Use REST endpoints under `/api/`. Prefer JSON, predictable status codes, and consistent error shapes.
Do not expose internal stack traces or sensitive database details.

## Error Handling

Return explicit loading, empty, error, and success states. Log server errors without sensitive data.
Return useful client-safe messages and stable status codes.

## Dependency Management

Install only dependencies required for the approved phase. Do not add paid or cloud-only services.
Pin workspaces through npm and keep lockfile changes reviewable.

## Maintainability

Keep functions focused, separate infrastructure from business modules, document intentional exceptions,
and verify behavior through targeted linting and tests.
