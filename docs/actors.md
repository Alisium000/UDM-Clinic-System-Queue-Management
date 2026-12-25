# Actors

## System Boundary

The system boundary is:

**UDM Clinic Appointment and Queue Management System**

The boundary includes the React frontend, Express API, authentication and authorization mechanisms,
Prisma ORM, PostgreSQL persistence, planned Socket.IO communication, internal notification delivery,
waiting-time estimation, public queue views, reporting, and audit behavior.

## Primary Human Actors

### ACT-001 — Patient

An eligible patient is a student, faculty member, or university employee. Patient category is
account information, not a separate system authorization role.

Responsibilities include registration and identity verification, unified login, viewing services and
schedules, appointment and virtual walk-in activities, queue and waiting-time access, QR pass access,
notifications, permitted preferences, and authorized personal administrative visit history.

Patients are restricted from other patients' private records and privileged clinic operations.

### ACT-002 — Clinic Personnel

An authorized clinic operations user. Physician, dentist, nurse, clinic assistant, and custom
templates are configurable permission profiles, not separate UML actors or login systems.

Interactions include authorized appointment operations, walk-in and check-in processing, queue
operations, urgent-case registration, service availability updates, administrative visit records,
operational information, and relevant notifications. Access is permission-dependent and
service-restricted where assigned.

### ACT-003 — Clinic Administrator

An authorized clinic-level administrator. Responsibilities include patient and registration account
management, university directory records, personnel accounts and permitted permissions, clinic
services and schedules, admission and capacity settings, reports, and clinic-level settings.

Clinic administrators do not automatically receive confidential health information or
super-administrator privileges.

### ACT-004 — Super Administrator

A system-wide administrator responsible for administrator accounts, authorized administrative
privileges, global security and system settings, and authorized system-wide audit access.

Super administrators do not automatically inherit clinic personnel operations or unrestricted patient
information access.

## Supporting Human Actor

### ACT-005 — Public Queue Viewer

A person viewing the privacy-safe public queue interface. This actor can view only approved queue
numbers and service or delay status. Public Queue Viewer is not an authenticated account role, does
not require registration or login, and receives no privileged permissions.

The public queue display itself is an internal application interface inside the system boundary.
It is not a separate external UML actor. Public Queue Viewer is the supporting human actor associated
with viewing that approved interface.

No external SMS gateway, email provider, payment system, hospital system, or AI diagnosis actor is
included. Internal database, framework, real-time transport, notification, and estimation components
remain inside the system boundary.

## Classification and Specialization

| Actor | Classification | Rationale |
| --- | --- | --- |
| ACT-001 Patient | Primary human actor | Directly initiates patient portal goals. |
| ACT-002 Clinic Personnel | Primary human actor | Directly initiates authorized operational goals. |
| ACT-003 Clinic Administrator | Primary human actor | Directly initiates clinic administration goals. |
| ACT-004 Super Administrator | Primary human actor | Directly initiates system-wide administration goals. |
| ACT-005 Public Queue Viewer | Supporting human actor | Views only the privacy-safe public interface; no account or authorization role. |

Student, faculty, and university employee are patient categories, not actors. Physician, dentist,
nurse, clinic assistant, and custom permission profiles are not actors. No generalization is used:
super administrator is not modeled as an unrestricted subtype of clinic administrator, and
administrators do not inherit clinic personnel operations automatically.

## Portal Relationships

The unified login routes an authenticated account to the patient, clinic personnel, or administration
portal according to role and permissions. Clinic administrator and super administrator share the
administration portal but have distinct authorized boundaries.
