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

The unified login preview provides one entry point for three fictional accounts: Alex Student
(Patient), Jordan Reyes (Clinic Personnel), and Morgan Santos (Clinic Administrator). Selecting an
account navigates to the corresponding preview, and a session-storage-backed frontend session keeps
the account identity visible while navigating. Logout returns to `/login` and clears the simulated
account. Direct portal visits use a preview fallback. This behavior is a temporary development
simulation and must be replaced with backend-managed authentication and authorization.

## Capabilities and Constraints

The approved stack is React, Vite, JavaScript/JSX, Tailwind CSS, React Router, Lucide React,
Express, Prisma, PostgreSQL, and Socket.IO. Frontend previews use fictional data and local-only
simulation. Authentication, real appointments and queues, requirement submissions, database models,
migrations, operational API routes, Socket.IO behavior, and persisted clinic workflows remain out of
scope.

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
