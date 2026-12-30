# UDM Clinic Repository Instructions

## Purpose

Build a modern, responsive clinic appointment and queue management system for Universidad de Manila.
Phase 00 is limited to project foundation and engineering standards. Do not implement clinic business
logic outside an explicitly approved phase.

## Approved Stack

- React, Vite, JavaScript/JSX, Tailwind CSS, shadcn/ui, React Router, and Lucide React
- Node.js and Express.js with a REST API
- PostgreSQL and Prisma ORM
- npm workspaces
- ESLint, Prettier, EditorConfig, Vitest, Supertest, and Playwright

## Architecture

- Keep `client/` and `server/` as separate npm workspace applications.
- Organize client code by responsibility and feature; do not put server code in the client.
- Organize server code in `src/modules/`, `src/middleware/`, `src/config/`, and `src/utils/`.
- Keep API routes thin and put reusable business behavior in modules or services.
- Use parameterized database access and version-controlled migrations.
- Do not create database models or run migrations without explicit approval.

## Development Workflow

1. Inspect existing implementation and the exact approved requirement.
2. Make only the requested changes.
3. Preserve existing behavior and external skill files.
4. Run targeted lint, build, test, and health verification.
5. Report changed files, verification results, blockers, and the next approval boundary.

## Coding Standards

- Use consistent JavaScript ES module syntax.
- Prefer small, named functions and explicit data flow.
- Reuse existing components and utilities rather than duplicating them.
- Use semantic HTML, accessible names, keyboard support, and visible focus states.
- Keep loading, empty, error, and success states understandable and truthful.
- Never pretend an operation succeeded before a confirmed server response.

## Security and Privacy

- Never commit credentials, `.env` files, database dumps, tokens, or personal information.
- Use least-privilege database accounts and restricted CORS in future runtime configuration.
- Require server-side authorization and validation for protected resources.
- Minimize sensitive data, avoid sensitive logs, and use fictional records in development.
- Protect against SQL injection, XSS, CSRF where applicable, and unsafe session handling.
- Development account seeding uses only `dev.patient`, `dev.personnel`, and `dev.admin`; it
  generates random credentials and writes them only to the ignored `server/.local/` handoff path.
- The seed must not reset existing credentials, revoke sessions, alter existing role assignments,
  create permissions, or seed a Patient without its configured development-only mobile number.
- Local development uses the non-superuser `udm_clinic_app` account for application connections,
  Prisma CLI/migrations, and approved development seeds. Prisma CLI and runtime both select
  `DATABASE_URL`; do not reintroduce a separate local migration connection.
- The approved local database setup grants `udm_clinic_app` database CONNECT/CREATE, `public`
  schema USAGE/CREATE, DML on the existing application tables, and sequence access. It owns the
  application and Prisma metadata objects. Default privileges cover future tables and sequences
  created by this role in `public` and `prisma`; database and `public` schema ownership remain
  unchanged. The legacy migration role is NOLOGIN.
- `server/sql/grant-udm-clinic-app-runtime.sql` records the guarded local setup already applied.
  Do not rerun it blindly or alter local database permissions without explicit approval. Database
  permissions do not replace backend authentication or application authorization.

## Scope and Approval

- Requirement approval must come from the user or an explicitly approved specification.
- Do not infer clinic procedures or create production schema relationships.
- Do not add paid services, cloud dependencies, Docker, TypeScript, or unapproved frameworks.
- Stop at the requested phase and wait for review before expanding scope.

## Skills

- Use `.github/skills/impeccable/` for relevant visual quality work.
- Use `.agents/skills/vercel-react-best-practices/` and composition patterns for React work.
- Use `.agents/skills/web-design-guidelines/` for explicit accessibility or UI review.
- Use selected animation skills only for motion tasks.
- Preserve third-party skill files and never install or activate additional skills without approval.
