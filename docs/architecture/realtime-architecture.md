# Realtime Architecture

Socket.IO is an approved planned integration and is not implemented. The design below is proposed.

## Transport and rooms

- Separate public, account, and service rooms.
- Account rooms receive only the authenticated user's authorized notifications and personal status.
- Personnel service rooms receive only assigned service operational updates.
- Public queue rooms receive privacy-safe derived projections.
- Socket.IO event authorization is repeated server-side; room membership is not a security substitute.

## Proposed event families

| Event | Recipient | Payload |
| --- | --- | --- |
| `queue.entry.changed` | Authorized personnel and affected patient | State, position or estimate, service |
| `queue.called` | Assigned service and affected patient | Queue number, called state |
| `queue.paused` | Assigned personnel and public room | Service and public-safe status |
| `queue.resumed` | Assigned personnel and public room | Service and public-safe status |
| `appointment.status.changed` | Affected patient and authorized personnel | Appointment reference and status |
| `notification.created` | Affected account | Notification content |
| `public.queue.changed` | Public room | Queue number and service/delay status only |

The exact event names and payload versions require implementation approval. No names or identifiers
are to be included in public payloads.

## Delivery

Socket.IO delivery is an enhancement, not the only notification history. Persistent notification rows
support replay and in-app fallback. Reconnection reloads authoritative state over REST or an authorized
snapshot event.

## Event contract audit

Events are emitted only after the relevant database transaction commits. PostgreSQL remains authoritative.
Payloads use opaque IDs or version fields where authenticated recipients need state; public payloads contain
only queue number, service and delay status.

| Event | Purpose | Producer | Authorized recipients | Room/subscription | Minimal payload | Commit and reconnection behavior |
| --- | --- | --- | --- | --- | --- | --- |
| `queue.entry.changed` | Notify authorized state/estimate changes | Queue and walk-in service | Affected patient and assigned personnel | `account:<id>`, `service:<id>:staff` | Queue entry ID, version, state, public-safe position/estimate | Emit after commit; reconnect with REST snapshot; ignore stale versions |
| `queue.called` | Notify the patient called and staff audience | Queue service | Affected patient and assigned service staff | Account and service staff rooms | Queue entry ID, public queue number, called state, version | Emit after commit; replay from current queue REST resource |
| `queue.paused` | Notify interruption or temporary pause | Queue service | Assigned staff and public viewer | Service staff and public room | Service ID, paused state, version | Emit after commit; public payload excludes patient data |
| `queue.resumed` | Notify resume after pause or interruption | Queue service | Assigned staff and public viewer | Service staff and public room | Service ID, active state, version | Emit after commit; public payload excludes patient data |
| `appointment.status.changed` | Notify appointment state changes | Appointment service | Affected patient and authorized personnel | Account and service staff rooms | Appointment public reference, state, version | Emit after commit; refetch appointment by authorized REST resource |
| `notification.created` | Inform an account of persistent notification availability | Notification service | One affected account | Account room | Notification ID, event type, severity, created time | Emit after commit; persistent row is source for missed delivery |
| `public.queue.changed` | Update public display | Queue projection service | Public Queue Viewer | `public:queue` | Service code, public queue number, service/delay status, version | Emit after commit; refresh public REST snapshot on reconnect |

## Reconnection and integrity

- New connections must authenticate or enter only the public room.
- The client requests an authorized snapshot after connection or reconnection.
- Duplicate events are ignored by entity and version or event ID.
- Out-of-order events are resolved by reloading the REST resource, not by trusting realtime state.
- Missed events are identified from stale versions or missed connection state.
- Session expiry revokes room membership and rejects further subscriptions.
- Permission or service assignment changes trigger room removal and a refreshed authorization snapshot.
- No confidential payload is sent to public rooms.
- Browser closure does not guarantee a live event; Notification history remains authoritative.
