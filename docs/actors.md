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

An authorized administrator responsible for patient and registration account management, approved
patient identity administration, personnel accounts and permissions, clinic services and schedules, admission and
capacity settings, reports, clinic and system settings, administrator accounts and privileges, and
authorized audit access. Administrative actions remain subject to approved permissions, scope checks,
and auditing. This role does not imply unrestricted access to confidential patient information or
clinic personnel operations.

## Supporting Human Actor

### ACT-004 — Public Queue Viewer

A person viewing the privacy-safe public queue interface. This actor can view only approved queue
numbers and service or delay status. Public Queue Viewer is not an authenticated account role, does
not require registration or login, and receives no privileged permissions.

The public queue display itself is an internal application interface inside the system boundary.
It is not a separate external UML actor. Public Queue Viewer is the supporting human actor associated
with viewing that approved interface.

The shared on-site registration workflow serves UDM students and non-student admission applicants
through a public form opened by the clinic's shared QR code. An admission applicant is a visitor
category, not an authenticated actor, portal, or account role. The frontend preview simulates the
shared UDM-C daily sequence locally and does not create queue assignments or records.

No external SMS gateway, email provider, payment system, hospital system, or AI diagnosis actor is
included. Internal database, framework, real-time transport, notification, and estimation components
remain inside the system boundary.

## Classification and Specialization

| Actor                        | Classification         | Rationale                                                                       |
| ---------------------------- | ---------------------- | ------------------------------------------------------------------------------- |
| ACT-001 Patient              | Primary human actor    | Directly initiates patient portal goals.                                        |
| ACT-002 Clinic Personnel     | Primary human actor    | Directly initiates authorized operational goals.                                |
| ACT-003 Clinic Administrator | Primary human actor    | Directly initiates clinic administration goals.                                 |
| ACT-004 Public Queue Viewer  | Supporting human actor | Views only the privacy-safe public interface; no account or authorization role. |

Student, faculty, and university employee are patient categories, not actors. Physician, dentist,
nurse, clinic assistant, and custom permission profiles are not actors. No actor generalization is
used. Administrative authority belongs to the single Clinic Administrator role; permissions still
limit access to approved administrative functions and scopes.

## Portal Relationships

The unified login routes an authenticated account to the patient, clinic personnel, or administration
portal according to role and permissions. Clinic Administrator is the only administrative role and
holds the approved clinic and system administration responsibilities.
