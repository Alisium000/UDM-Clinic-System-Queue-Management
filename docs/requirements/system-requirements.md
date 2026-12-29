# System Requirements

## Project Introduction

The UDM Clinic Appointment and Queue Management System is a responsive web-based academic project
for Universidad de Manila. It supports clinic access, advance appointments, walk-in participation,
physical queue operations, and administrative management for eligible students, faculty, and
university employees. The current patient portal frontend preview demonstrates a UDM student. A
non-student admission applicant appears only as a visitor category in a development-only shared
on-site registration preview, not as a separate account role or portal.

## Objectives

- Improve access to university clinic services.
- Organize advance appointments and same-day queues.
- Provide privacy-conscious real-time operational information.
- Support authorized staff and administrators.
- Preserve separate appointment and queue lifecycles.

## Intended Users

| Actor                | Scope                                                                                                             |
| -------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Patient              | Eligible enrolled or employed university patients using the patient portal                                        |
| Clinic personnel     | Authorized users operating appointments, check-in, and queue workflows                                            |
| Clinic administrator | Users managing clinic operations, accounts, permissions, administrator privileges, system settings, and reporting |
| Public queue viewer  | Supporting human viewer of a privacy-safe browser display inside the application                                  |

Patient categories (student, faculty, and university employee) are distinct from system roles. The
development preview's admission-applicant category is not an authenticated user role and does not
change the approved system-wide eligibility rules.

## System Boundaries

The approved system is an appointment and queue management application, not a complete electronic
medical records system. It manages administrative visit records only. A limited patient-facing
summary may show service, date, attending personnel, status, and a brief nonclinical summary; detailed
clinical notes and full medical histories are out of scope. Clinical urgency decisions remain with
appropriately qualified personnel.

## Approved Modules

1. Unified authentication
2. Registration and identity verification
3. Dynamic clinic services
4. Appointment management
5. Mixed queue management
6. Physical and virtual walk-in registration
7. Urgent case handling
8. QR-assisted check-in
9. Public queue display
10. Waiting-time estimation
11. Congestion analytics
12. Personnel permissions
13. Administration and permissions
14. Notifications
15. Administrative visit records
16. Audit logging

## Requirements Status

This document consolidates approved Phase 01 requirements. Functional and non-functional statements
are organized in [functional requirements](./functional-requirements.md) and
[non-functional requirements](./non-functional-requirements.md). High-level decisions are listed in
[business rules](./business-rules.md), with unresolved items in
[scope and limitations](./scope-and-limitations.md).

Approved requirements describe intended system behavior. Proposed implementation approaches do not
become requirements unless explicitly approved in a later phase.

## Dependencies and Constraints

- Existing front-end stack: React, Vite, JavaScript, JSX, HTML, CSS, Tailwind CSS, shadcn/ui,
  React Router, and Lucide React.
- Existing back-end stack: Node.js, Express, Prisma ORM, PostgreSQL, and planned Socket.IO
  integration.
- Development environment: Visual Studio Code, npm workspaces, Git, GitHub, and DBeaver.
- PostgreSQL, Prisma connectivity, secure sessions, and Socket.IO are not documented as implemented
  merely because they are approved technologies.
- External patients and visitors are outside the approved scope.
- Provider-level scheduling is outside scope.
- Browser notification behavior depends on browser support, user permission, and secure context.

## References

- [Functional requirements](./functional-requirements.md)
- [Non-functional requirements](./non-functional-requirements.md)
- [Business rules](./business-rules.md)
- [Scope and limitations](./scope-and-limitations.md)
- [Architecture standards](../architecture/standards.md)
- [Database normalization standards](../database/normalization.md)
- [Security and privacy standards](../security/privacy.md)
