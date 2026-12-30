# Architecture Scenario Review

## Patient registration and login

The proposed flow distinguishes central Patient identity, UniversityIdentity credential evidence,
PatientCategoryHistory, Account, role, and session state. It does not make Patient depend on Account
and it avoids identity proofing assumptions by using manually reviewed staff confirmation.

## Advance appointment booking

The design separates appointment state from queue state, revalidates availability, and proposes atomic
reservation and history updates. Final confirmation mode and deadline policies remain pending.

## Mixed appointment and walk-in queue

The design gives each service and operating day an independent queue and separate queue entry history.
Ordinary queue entries may represent appointment or walk-in origin without merging lifecycles.
Final insertion and priority rules remain pending.

## QR check-in

The pass is opaque and short-lived in the proposed design. The server consumes it atomically with the
matching target and operator validation. Raw pass values are not stored.

## Urgent case interruption

The proposed urgent administrative case is separate from automated triage. Routine queue entries remain
historically intact. Institutional emergency and resumption procedures remain unverified.

## Public queue display

The public projection is derived from queue state and excludes names, identifiers, reasons, and
operational details. Realtime public rooms use the same privacy-safe payload.

## Permission escalation

Account roles and granular service-specific permissions are separate. Administrative actions are audited
and the Clinic Administrator holds the approved clinic and system administration responsibilities.

## Reporting

Reports use aggregate operational snapshots or aggregate queries. The design excludes patient-level
data from unauthorized congestion views and leaves exact metrics and periods unresolved.
