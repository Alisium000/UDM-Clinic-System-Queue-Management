# Changelog

## Unreleased - Authentication Architecture and Decision Review

- Reviewed the Authentication and Authorization Foundation proposal and existing implementation
  findings.
- Added options, consequences, recommendations, user/institution approval gates, and a dependency-aware
  implementation sequence.
- Corrected security finding paths and clarified that the reported items are preview limitations or
  missing foundations, not confirmed exploitable backend vulnerabilities.
- No application code, Prisma contract, migration, database object, dependency, or interface was changed.

## Unreleased - Unified Login and Connected Portal Navigation

- Added a temporary Choose Account selector with Alex Student, Jordan Reyes and Morgan Santos demo accounts.
- Connected login submissions to the Patient, Clinic Personnel and Clinic Administrator dashboard routes.
- Added a development-only session that persists across refreshes, presents the matching account identity and supports logout.
- Preserved direct portal preview fallbacks and the existing development-only role switcher.
- Documented that the selector and simulated session are frontend-only prototypes, not real authentication or authorization.

## Unreleased - Clinic Personnel Portal Finalization

- Added shared-clinic-QR preview access for personnel and retained the public `/clinic-registration-preview` destination.
- Finalized visit-record filtering and detail previews, including patient category and submission context.
- Organized appointment fixtures by Medical and Dental service tabs with search, date, status, and STU reference details.
- Refined queue borders, equal-height panels, lane and filter alignment, search, All Queues, and expanded View All preview interactions.
- Removed the Scan the QR Pass check-in workflow while retaining manual reference and walk-in registration previews.
- Preserved fictional-only behavior; no QR generation, queue persistence, backend mutation, payment, or document-upload functionality was implemented.

## Unreleased - Student Portal and Shared Registration Previews

- Added annual medical-requirement status and verification progress with in-person submission guidance.
- Added fictional clinic events, announcements, and limited patient-facing visit summaries.
- Reworked the patient overview to surface appointment, requirements, notification, event, and history previews without claiming live clinic availability.
- Removed the personal student QR illustration and shortcut while retaining the shared clinic QR registration entrypoint.
- Demonstrated new UDM-C numbers per physical registration using an in-memory preview sequence; STU appointment references remain separate.
- No applicant portal, authentication, document upload, database persistence, real queue entry, or concurrency protection was implemented.

## Unreleased - Three-Role Administration Model

- Removed the retired administrator preview, route access, selector option, and navigation.
- Consolidated the existing administrator preview responsibilities under Clinic Administrator.
- Updated product, role, requirements, and architecture documentation to the three-role model.
- No database role implementation, user records, models, or migrations exist or were changed.

## Unreleased - Development Role Switcher

- Added a compact development-only role selector to the shared application header.
- Added direct Patient, Clinic Personnel and Clinic Administrator preview switching.
- Updated the temporary homepage with a Portal Previews section and completed/development status labels.
- Preserved sidebar, breadcrumb, account presentation, theme and sidebar preferences during role changes.
- Kept preview switching excluded from production routes and modules.

## Unreleased - Phase 03.07.1 Patient Portal Visual Refinement

- Added centralized patient page headings and corrected nested-route navigation matching.
- Refined overview greeting, clinic availability, action cards, visit and queue summaries.
- Added state-driven My Queue previews and development-only scenario controls.
- Synchronized preview notification counts across the sidebar, header and notification page.
- Added cohesive profile presentation, themed appearance selectors and accessible notification switches.
- Improved mobile branding, account and notification controls, and removal of duplicate page headings.
- Verified representative desktop, mobile and dark-theme renders; no page-level overflow at tested widths.

## Unreleased - Phase 03.07 Complete Patient Portal Frontend

- Implemented the patient overview with a faithful forest-green, sage and organic editorial composition.
- Added patient appointment, booking, rescheduling, detail and QR-check-in preview routes.
- Added virtual walk-in and queue-state preview presentations.
- Added visit history, notification and account-settings frontend previews.
- Added responsive desktop, tablet and mobile layouts plus theme-aware patient surfaces.
- Preserved development-only route isolation and all fictional preview data boundaries.
- No authentication, database, appointment mutations, queue insertion or real notification delivery was implemented.

## Unreleased - Phase 03.06 Batch 03.1.1 Organic Boundary Correction

- Replaced the rectangular branding fill with nested SVG silhouettes over the shared theme-aware page background.
- Let the desktop and tablet wave extend past the branding column without clipping and added a horizontal mobile wave edge.
- Removed the tablet column minimum that could cause horizontal overflow.

## Unreleased - Phase 03.06 Batch 03.1 Account-Access Polish

- Refined the organic institutional boundary with coordinated alternating Bézier curves.
- Reduced and optically repositioned the account editorial headline.
- Moved account recovery beneath the password field and grouped activation/registration below sign-in.
- Made the account theme selector compact and icon-led with accessible names and tooltips.
- Preserved existing account functionality and development-only preview isolation.

## Unreleased - Phase 03.06 Unified Account-Access Interfaces

- Added shared organic account-access layout and original layered SVG artwork.
- Added unified login, account activation, registration request and recovery presentations.
- Added password visibility controls, validation, loading and account-status preview states.
- Added production account routes and development-only account-preview routes.
- No authentication, session, database, account-creation or recovery delivery behavior was implemented.

## Unreleased - Phase 03.02.1 Application Shell Refinement

- Expanded and reinforced the reusable table foundation with consistent spacing, header contrast and overflow behavior.
- Replaced generic desktop sidebar arrows with Lucide panel icons and retained sidebar dimensions.
- Added distinct information, success, warning and critical alert semantic tokens for both themes.
- Reduced unnecessary button, form-label, navigation and status typography weight.
- No dependencies, skills, backend services or database functionality were added.

## Unreleased - Phase 03.04-03.05 Application Shell

- Added a reusable application shell with desktop sidebar, top header, breadcrumbs and page header.
- Added centralized patient, personnel and clinic administrator navigation configurations.
- Added persisted collapsed-sidebar preference and a responsive, focus-managed mobile drawer.
- Added account menu, dialog, form field, alert, empty-state and table foundation examples.
- Added development-only application preview routes with fictional role selection.
- No authentication, authorization, portal dashboard, clinic workflow or backend functionality was added.

## Unreleased - Phase 03 Batch 01.1 Visual Foundation Refinement

- Removed the legacy hardcoded foundation styles that overrode semantic dark-theme colors.
- Added semantic status-container text, dark primary-hover and subtle surface/token refinements.
- Self-hosted variable WOFF2 assets for Inter and Plus Jakarta Sans and added SIL OFL notices.
- Updated theme browser chrome and documented targeted contrast and font-loading verification.

## Unreleased - Phase 03.01-03.03 Visual Foundation

- Added a provisional Contemporary Hybrid visual identity and centralized OKLCH semantic tokens.
- Added persistent light, dark and system theme support with early startup theme application.
- Added accessible theme controls, minimal button/status primitives and responsive foundation styles.
- Added a fictional development-only design-system preview at `/design-preview`.
- Documented typography fallbacks, component conventions, motion, accessibility and the 20 design principles.
- No authentication, portal, appointment, queue, database, migration or backend implementation was added.

## Unreleased — Phase 02.03–02.12 Architecture Draft

- Added business-rule and workflow documentation for the approved actor and use-case baseline.
- Added context, DFD Level 0, DFD Level 1, logical ERD, normalization, and data-dictionary drafts.
- Added proposed system, REST API, realtime, and deployment architecture documentation.
- Added stage status, traceability, scenario review, and architecture approval artifacts.
- Preserved pending PD-001 through PD-024 and no unsupported institutional procedures.
- No application source, Prisma models, migrations, dependencies, environment files, or commits were added.
- The architecture remains drafted and awaits explicit user review; Phase 03 was not started.

## Unreleased — Targeted Phase 02 Architecture Audit

- Added 13-area workflow completeness coverage and DFD balancing matrix.
- Added four focused ERD views and per-table normalization evidence.
- Added complete 28-table/216-attribute proposed data-dictionary inventory.
- Audited 58 proposed REST endpoint operations and seven detailed realtime event contracts.
- Added all 30 required architecture scenario walkthroughs and downstream traceability.
- Added the PD-001 through PD-024 user-facing decision review.
- Visual rendering and runtime behavior remain unverified; no implementation changes were made.

## Unreleased — Phase 02 Decision Consolidation

- Approved PD-001 through PD-024 technical direction for a provisional development baseline.
- Reclassified the six previously blocked scenarios: all now conditionally supported or awaiting exact policy/configuration.
- Preserved institutional and exact-value approval boundaries.
- Updated architecture status, pending decision, scenario, traceability and project scope documentation.
- No application source, Prisma model, migration, dependency, configuration or credential change was made.
- Phase 02 is frozen for provisional development review; Phase 03 was not started.

## Unreleased — Phase 02.02 Actors and Use Case Documentation

- Added the four approved primary human actors and a supporting Public Queue Viewer actor.
- Corrected the public queue display to remain an internal application interface.
- Added a 46-use-case catalog grouped by the approved functional domains.
- Added actor-to-use-case access boundaries and requirements traceability.
- Added five editable PlantUML use case diagram sources.
- Preserved unresolved lifecycle, permission, queue, estimation, and institutional decisions.
- Phase 02.02 documentation is available for review and remains pending approval.
- The next proposed task is Phase 02.03 — Business Rules and Workflows.

## Unreleased — Phase 02.01 Formal Requirements Documentation

- Consolidated approved Phase 01 requirements into traceable system, functional, and non-functional
  requirements documents.
- Added approved high-level business rules and a pending-decision register.
- Updated project scope and README status while preserving the current Phase 00 implementation.
- Clarified that institutional clinic procedures and several detailed workflows remain unverified or
  deferred.
- Phase 02.01 remains pending user review and approval.

## Unreleased — Controlled Prisma Security Remediation

- Upgraded Prisma CLI from 7.10.1 to 8.0.1.
- Removed the unused Prisma 7 client package.
- Added the mutually compatible Prisma 8 PostgreSQL runtime packages.
- Updated Prisma configuration to the Prisma 8 PostgreSQL contract format.
- Preserved PostgreSQL and made no schema, model, migration, or database changes.

## 0.1.0 — Phase 00 Foundation

- Established the npm workspace monorepo foundation.
- Added React, Vite, Tailwind CSS, React Router, and Lucide React dependencies.
- Added Express and Prisma configuration scaffolding.
- Added the minimal `/api/health` endpoint.
- Added temporary front-end health communication.
- Added repository instructions and project standards documentation.
- Preserved existing external skill directories.
## Unreleased - Clinic Administrator Portal

- Added the complete development-only Clinic Administrator portal with Executive Overview,
  Personnel, Appointments, Queue Monitoring, Services, Medical Requirements, Reports and
  Clinic Settings modules.
- Added fictional personnel and permission-template interactions, appointment and service
  configuration previews, shared UDM-C queue monitoring, requirement status updates, report
  filters/export preview, and local settings state.
- Updated administrator navigation, routes, role switching integration and responsive preview
  presentation. No authentication, authorization, persistence, real report export or backend
  administrator operations were implemented.

