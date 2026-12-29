# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The system has exactly three authenticated roles: Patient, Clinic Personnel, and Clinic Administrator.
The current patient portal preview demonstrates a fictional UDM student. A non-student admission
applicant appears only as a visitor category in the shared on-site registration preview; this does
not create an applicant portal or a fourth role. A Public Queue Viewer is a supporting unauthenticated
viewer, not a system role.

## Product Purpose

The UDM Clinic Appointment and Queue Management System is being developed to support clinic
appointment and queue operations. Its future surfaces must communicate clearly, reduce operational
friction, and remain accessible in light or dark working environments.

## Operating Context

Clinical operations may involve reception desks, staff workstations, shared displays, mobile devices,
and varying ambient-light conditions. The repository includes development-only frontend previews,
including student portal and shared on-site registration examples. These are not live clinic workflows.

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
