# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The system has exactly three authenticated roles: Patient, Clinic Personnel, and Clinic Administrator.
The system supports four patient categories: STUDENT, ADMISSION_APPLICANT, FACULTY, and
UNIVERSITY_EMPLOYEE. Patient category is not an authentication role and does not change the three
top-level roles. Admission applicants may receive clinic services without credentials or an account.
The current patient portal preview demonstrates fictional data only. A Public Queue Viewer is a
supporting unauthenticated viewer, not a system role.

## Product Purpose

The UDM Clinic Appointment and Queue Management System is being developed to support clinic
appointment and queue operations. Its future surfaces must communicate clearly, reduce operational
friction, and remain accessible in light or dark working environments.

## Operating Context

Clinical operations may involve reception desks, staff workstations, shared displays, mobile devices,
and varying ambient-light conditions. The repository includes development-only frontend previews,
including student portal and shared on-site registration examples. These are not live clinic workflows.

The development-only Patient, Clinic Personnel, and Clinic Administrator previews use fictional data
and local-only interactions. They remain separate from the live account-access routes. `/login` uses
server-managed authentication, and `/portal/:role` requires a server session and matching role. Direct
preview visits remain labeled and isolated under `/app-preview/:role`.

## Capabilities and Constraints

The approved stack is React, Vite, JavaScript/JSX, Tailwind CSS, React Router, Lucide React,
Express, Prisma, PostgreSQL, and Socket.IO. Frontend previews use fictional data and local-only
simulation. An approved Authentication and Patient foundation has implementation source and an
additive migration plan. The migration has not been applied because the application database role
lacks the database-level CREATE privilege required by the migration tool. Until an approved migration
role is available and the schema is verified, the foundation is not an operational live service. Real
appointments and queues, requirement submissions, Socket.IO behavior, and persisted clinic workflows
remain out of scope.

Online student appointments use STU references; physical campus visits use a new UDM-C queue number
from the shared daily sequence for each registration. The sequence is shared by students and
non-student admission applicants. The clinic QR is a public registration entrypoint, not a personal
student QR code.

The development-only Clinic Personnel preview covers operational overview, visit records,
service-based appointments, shared QR registration access, queue management, manual reference
check-in, and walk-in registration. These views use fictional records and local-only interactions;
they do not imply live authentication, persistence, QR generation, or server-confirmed clinic actions.

The development-only Clinic Administrator preview covers executive overview, personnel accounts
and permission templates, appointment and scheduling oversight, clinic-wide queue monitoring,
services, medical requirement verification, reporting and clinic settings. These views use
fictional records and session-local interactions only. They do not implement authentication,
authorization, permissions, database mutations, real report export or real-time monitoring.

## Brand Commitments

- Contemporary Hybrid visual identity.
- Institutional professionalism with calm, approachable healthcare usability.
- A restrained forest-green, sage, gold, and neutral palette.
- No unverified official institutional logos or branding claims.

## Evidence on Hand

The repository contains approved requirements and architecture documentation. No official font,
logo, or institutional brand asset is confirmed for this implementation.

## Product Principles

- Clarity and scanability over decoration.
- Semantic, reusable foundations over page-specific styling.
- Server-authoritative operations remain behind future implementation boundaries.
- Privacy and fictional development content.

## Accessibility & Inclusion

Target WCAG 2.2 AA for applicable controls and states. Support keyboard use, visible focus,
reduced motion, responsive text, status text in addition to color, and 44px mobile touch targets.
