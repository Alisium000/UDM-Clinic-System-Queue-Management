# REST API Design

The API is proposed for future implementation. It does not describe implemented routes.

## Conventions

- Base path: `/api/v1` (proposed technical decision PTD-001).
- JSON request and response bodies.
- Server-managed session authentication.
- Stable resource IDs are opaque or internal identifiers never exposed in public queue projections.
- Pagination is cursor or page based by resource volume.
- Dates use ISO 8601; timestamps are stored consistently and presented in the approved Philippine time zone.
- Protected operations enforce authorization and resource ownership server-side.

## Response shape

Success responses use HTTP 200, 201, 204, or 202 as appropriate. Mutating operations return a confirmed
server state rather than relying on optimistic UI updates.

```json
{
  "data": {},
  "meta": {
    "requestId": "opaque-id"
  }
}
```

Error responses use:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Client-safe explanation",
    "details": [],
    "requestId": "opaque-id"
  }
}
```

## Proposed endpoint groups

| Area           | Proposed operations                                                                                                                                                                                                                                                                                                                                                        |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Authentication | `POST /auth/login`, `POST /auth/logout`, `GET /auth/session`, `POST /auth/recovery`, `POST /auth/recovery/confirm`                                                                                                                                                                                                                                                         |
| Registration   | `POST /registrations`, `GET /registrations/:id`, `POST /registrations/:id/decision`, `POST /registrations/:id/activate`                                                                                                                                                                                                                                                    |
| Patient identity | Proposal only: Patient, UniversityIdentity, and PatientCategoryHistory endpoints are deferred until the Phase 05.01 model is approved; no directory or directory-import endpoints are approved.                                                                                                                                                                                |
| Accounts       | `GET /accounts`, `PATCH /accounts/:id/status`, `PATCH /accounts/:id/profile`                                                                                                                                                                                                                                                                                               |
| Services       | `GET /services`, `POST /services`, `PATCH /services/:id`, `GET /services/:id/schedules`, `PUT /services/:id/schedules`, `POST /services/:id/schedule-exceptions`                                                                                                                                                                                                           |
| Appointments   | `GET /appointments/availability`, `POST /appointments`, `GET /appointments/:id`, `POST /appointments/:id/cancel`, `POST /appointments/:id/reschedule`, `POST /appointments/:id/check-in`                                                                                                                                                                                   |
| Queues         | `GET /queues/:serviceId/current`, `POST /services/:serviceId/walk-ins/physical`, `POST /services/:serviceId/walk-ins/virtual`, `POST /queue-entries/:id/call`, `POST /queue-entries/:id/skip`, `POST /queue-entries/:id/recall`, `POST /queue-entries/:id/complete`, `POST /queue-entries/:id/priority`, `POST /queues/:serviceId/pause`, `POST /queues/:serviceId/resume` |
| Check-in       | `POST /check-in/passes`, `POST /check-in/qr`, `POST /check-in/manual`                                                                                                                                                                                                                                                                                                      |
| Urgent cases   | `POST /urgent-cases`, `PATCH /urgent-cases/:id`, `POST /urgent-cases/:id/complete`                                                                                                                                                                                                                                                                                         |
| Notifications  | `GET /notifications`, `PATCH /notifications/:id/read`, `GET /notification-preferences`, `PUT /notification-preferences`                                                                                                                                                                                                                                                    |
| Visits         | `POST /visits`, `GET /visits/:id`, `GET /visits/mine`, `GET /visits/authorized`                                                                                                                                                                                                                                                                                            |
| Administration | `GET /permissions`, `PUT /personnel/:id/permissions`, `PUT /administrators/:id/privileges`                                                                                                                                                                                                                                                                                 |
| Reports        | `GET /reports/congestion`, `GET /audit-logs`                                                                                                                                                                                                                                                                                                                               |
| Public queue   | `GET /public/queue`                                                                                                                                                                                                                                                                                                                                                        |

The exact endpoint set requires implementation-phase validation against use cases and authorization tests.

## Authorization matrix

| Operation type                   | Minimum server guard                                                        |
| -------------------------------- | --------------------------------------------------------------------------- |
| Patient own records              | Authenticated patient, account ownership, active account                    |
| Appointment and virtual walk-in  | Active patient and eligible service scope                                   |
| Clinic personnel action          | Assigned role or granular permission, service scope                         |
| Clinic administration            | Clinic-administrator authority and audit context                            |
| Clinic and system administration | Authorized Clinic Administrator role and applicable permission/scope checks |
| Public queue                     | No account data, no privileged fields, public display projection            |

## Concurrency rules

- Availability and reservation operations use transactions or capacity constraints.
- Queue mutations use version checks or conditional updates.
- QR pass consumption uses one-time atomic validation.
- Privilege changes write audit and update authorization state consistently.
