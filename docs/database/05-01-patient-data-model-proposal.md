# Phase 05.01 - Patient Data Model Proposal

## Status

This document records the logical patient identity baseline for Phase 05.01. The approved foundation
implementation has since added Prisma contract, application, and additive migration source. The
migration has not been applied because the application database role lacks the database-level CREATE
privilege required by the migration tool. No live Patient schema is available yet.

Implementation does not resolve the institutional and policy decisions below; those remain pending
unless explicitly marked resolved in this proposal.

## Purpose and scope

This proposal defines the logical patient-identity baseline. It covers `Patient`,
`UniversityIdentity`, and `PatientCategoryHistory`. Accounts, authentication, registration requests,
appointments, queues, visits, and medical requirements remain separate concerns. The approved
foundation implementation prepared its contract and migration source; the migration remains unapplied.

## Approved baseline rules

- Patient identity is durable, UUID-based, and independent of Account or credentials.
- `Patient.sex` records the sex value declared or documented during clinic registration for clinic
  recordkeeping. It represents sex, not gender identity. Its only permitted values are `MALE` and
  `FEMALE`, as approved by the user for the current project scope.
- The four patient categories are `STUDENT`, `ADMISSION_APPLICANT`, `FACULTY`, and
  `UNIVERSITY_EMPLOYEE`; category is not an authentication role.
- Names and other personal details are not unique identity or automatic merge keys.
- University identity verification is manual by authorized Clinic Personnel. No official directory/API
  integration or identity-document image storage is included.
- Applicants can receive service without a student credential or account. Applicant-to-student
  transition preserves the Patient UUID and appends category history.
- Physical visits use a shared daily `UDM-C` sequence, with a new number for every physical visit,
  including follow-ups. Online student appointments use separate `STU`-style references. These
  references belong to operational records, not Patient.
- Queue generation, daily reset, and concurrency handling belong to the later queue implementation
  phase.
- Annual medical requirements are physically submitted and tracked by academic year, submission and
  verification status, date, and history. Statuses remain Pending, Received, Under Verification,
  Verified, and Requires Follow-up. Follow-up requires another physical visit and a new `UDM-C` number.
  Medical requirement models and document uploads are outside this proposal.

## Problem resolved

The earlier design depended on `PatientProfile` as an account-linked profile and on
`UniversityDirectoryRecord` as a directory-integration entity. That combination conflicted with the
approved clinic workflow:

- a patient must exist independently of an authentication account;
- admission applicants may receive clinic services without student credentials or an account;
- university credentials are inspected manually by Clinic Personnel;
- the system does not integrate with an official UDM university directory.

This proposal replaces `PatientProfile` with independent `Patient` identity and replaces directory
integration assumptions with `UniversityIdentity`.

## Finalized models

### Patient

**Purpose**

`Patient` is the central, durable clinic identity for a person. It is created once for a person's clinic
relationship and is reused across future appointments, physical visits, queues, medical requirements,
and patient history.

**Important fields**

- `patientId`: generated UUID primary key.
- `firstName`: required.
- `middleName`: optional; null or empty is allowed.
- `lastName`: required.
- `suffix`: optional; null or empty is allowed.
- `dateOfBirth`: required date-only value.
- `sex`: required; stores the sex value declared or documented during clinic registration. It is not
  gender identity. The only permitted values are `MALE` and `FEMALE`.
- `contactNumber`: required text value.
- `emailAddress`: optional; null or empty is allowed.
- `currentCategory`: one of `STUDENT`, `ADMISSION_APPLICANT`, `FACULTY`, or
  `UNIVERSITY_EMPLOYEE`.
- `createdAt`, `updatedAt`: audit timestamps.

Names are stored separately; a display name can be assembled when needed. No separate full-name field
is proposed.

**Primary key**

- Generated UUID `patientId`.

**Relationships and cardinality**

- May exist with no account.
- May later have an optional account relationship, when the account model is approved.
- May have zero or more `UniversityIdentity` records.
- May have zero or more `PatientCategoryHistory` records; entries are appended when category changes.
- Future patient-specific operational records should reference `Patient.patientId`, not use the
  operational reference or Account as the durable patient identity.
- Account-to-Patient cardinality and foreign-key ownership are not finalized here.

**Uniqueness**

- `patientId` is unique.
- Names, date of birth, contact number, and email address are not unique Patient identity keys.
- University-issued identifiers are permanently unique within their `identityCategory` namespace as
  defined by Decision 03, but remain external references rather than the Patient primary key; their use
  to locate a returning Patient still requires manual identity confirmation.
- No automatic identity match or merge may rely on any one or combination of those personal fields.
- The generated Patient UUID remains the internal patient identity.

**Validation**

- `currentCategory` must be one of the four approved values.
- Required personal fields must be present; optional fields may be null or empty. Input normalization
  and field-specific validation details remain implementation considerations, not additional policy.
- Store date of birth as a date-only value and contact number as text.
- `sex` must be selected by Clinic Personnel from `MALE` or `FEMALE` based on the value provided or
  documented during registration. It must not be inferred from a name, appearance, identity number,
  or other unrelated personal information.
- A valid value must be selected before Patient registration can be completed. Do not assign a default.
- Store the value in uppercase and reject any value other than `MALE` or `FEMALE`.
- Corrections must be deliberate and authorized; do not silently change historical Patient information.
- Do not apply an unapproved age limit, contact-number format, or email-presence requirement.
- Category changes must preserve the existing patient and create category history.
- A patient can be registered before, and remain usable without, an account.

**Privacy**

- Patient details are confidential.
- Date of birth, sex, contact number, and email address are personal data requiring role-appropriate
  access and minimum-necessary use.
- Access is restricted to authorized Clinic Personnel and, when a patient-account link is approved,
  that patient's own authorized account.
- Patient names, date of birth, sex, contact details, and university identifiers must not appear in
  public queue displays or routine logs.
- Do not hard-delete a Patient while operational history refers to it. Any archival, anonymization, or
  deletion process requires a separately approved retention and disposal policy.

### UniversityIdentity

**Purpose**

`UniversityIdentity` stores the actual university-issued identifier for a patient after authorized
Clinic Personnel manually inspect and verify a presented student, faculty, or employee credential.
It identifies the affiliation type and records verification details. It is not a directory, university
database copy, or external identity source.

**Important fields**

- `universityIdentityId`: generated UUID primary key.
- `patientId`: foreign key to `Patient`.
- `identityCategory`: `STUDENT`, `FACULTY`, or `UNIVERSITY_EMPLOYEE`.
- `universityIdentifier`: the actual identifier shown on the verified university-issued credential:
  student number, faculty ID or university-issued faculty identifier, or employee ID or
  university-issued employee identifier. Do not invent or generate a replacement university ID.
- `verificationStatus`: verification state; exact allowed lifecycle values remain an implementation
  decision.
- `verifiedAt`: timestamp of manual verification.
- `verifiedByActorId`: reference to authorized Clinic Personnel, subject to the later account/actor
  model.

**Primary key**

- Generated UUID `universityIdentityId`.

**Relationships and cardinality**

- Many distinct `UniversityIdentity` records may belong to one `Patient` to preserve historical
  affiliations or identifiers. This does not permit an identifier to be reassigned to another Patient.
- A `Patient` may exist with no `UniversityIdentity`; admission applicants do not need a student
  number or university identity to register.
- `patientId` is a required foreign key.
- `verifiedByActorId` is unresolved until the personnel/actor model is approved. A verified record must
  have a responsible actor once verification is enabled; an unverified record may have no verifying actor.
- Whether multiple active identities of the same category may belong to one Patient remains open.

**Uniqueness constraints**

- `universityIdentityId` is unique.
- A university-issued identifier is permanently unique within its identifier namespace. In this model,
  `identityCategory` identifies the namespace; the proposed alternate key is
  `(identityCategory, universityIdentifier)` across all retained identity records.
- Once associated with a Patient, an identifier remains historically owned by that Patient and must
  never be assigned to another Patient. Departure, graduation, employment termination, or affiliation
  change does not release it.
- Do not automatically transfer an identifier or update its Patient owner. Retain historical ownership
  records; prevent duplicate assignments. A distinct identifier later issued to the same person must
  not overwrite the prior identifier record.
- The UniversityIdentity UUID remains the internal identity of each credential record. The actual
  university-issued identifier is an external reference, not a replacement for `Patient.patientId`.
- Verification data must not be used to automatically create or merge patients.

The approved permanent-uniqueness rule constrains duplicate assignments and returning-patient lookup.
The proposed database constraint is `UNIQUE (identity_category, university_identifier)` and applies
across all retained records, not only current or active identities. An authorized lookup may locate the
historical owner; personnel must still manually confirm identity and must not merge Patients
automatically. This is the system's approved identity-management policy, not a claim that UDM's
administrative identifier policy has been independently verified.

**Validation**

- Student, faculty, and employee categories use this model to retain the actual identifier after
  manual credential verification.
- Admission applicants have no required university identity.
- Store the actual university-issued identifier as verified only after authorized Clinic Personnel
  inspect the presented credential. A verified identity requires `verifiedAt` and a responsible
  verifying actor when the actor relationship is implemented.
- `UniversityIdentity` must record manual inspection. It must never claim automated official-directory
  validation.
- No credential photographs or scans are stored.

**Privacy**

- University identifiers are confidential.
- Store only the actual identifier, affiliation type, and verification details required by this
  workflow; do not duplicate Patient personal information.
- Access is restricted to authorized Clinic Personnel and Clinic Administrators according to their
  approved responsibilities.
- Do not expose university identifiers in public views or routine logs.

### PatientCategoryHistory

**Purpose**

`PatientCategoryHistory` is append-only history that records category changes without replacing or
copying the central `Patient` record.

**Important fields**

- `categoryHistoryId`: generated UUID primary key.
- `patientId`: foreign key to `Patient`.
- `previousCategory`: category before the change, nullable for the initial classification.
- `newCategory`: the category after the change.
- `changedAt`: timestamp of the change.
- `changedByActorId`: responsible actor reference when supported by the later authorization model.
- Optional change reason or confirmation reference if approved; neither is assumed for this baseline.

**Primary key**

- Generated UUID `categoryHistoryId`.

**Relationships and cardinality**

- Many history records belong to one `Patient`.
- The responsible actor is optional or unresolved until account authorization is modeled.
- Initial classification may or may not have a history row; only category transitions are confirmed as
  append-only history.

**Uniqueness constraints**

- `categoryHistoryId` is unique.
- No rule requires one history row per category; historical changes may repeat if a patient's category
  changes more than once.

**Validation**

- `previousCategory` and `newCategory` must use the four approved patient categories.
- `changedAt` is required.
- Initial classification may use a nullable previous category.
- No category history row may be updated or deleted as a normal lifecycle operation.

**Privacy**

- Category history is patient-confidential and visible only to authorized actors.

## Entity relationship diagram

```mermaid
erDiagram
    PATIENT ||--o{ UNIVERSITY_IDENTITY : "may have"
    PATIENT ||--o{ PATIENT_CATEGORY_HISTORY : "may have"

    PATIENT {
        uuid patient_id PK
        string first_name
        string middle_name
        string last_name
        string suffix
        date date_of_birth
        string sex
        string contact_number
        string email_address
        string current_category
        timestamp created_at
        timestamp updated_at
    }

    UNIVERSITY_IDENTITY {
        uuid university_identity_id PK
        uuid patient_id FK
        string identity_category
        %% Actual university-issued identifier retained after manual verification
        string university_identifier
        string verification_status
        timestamp verified_at
        uuid verified_by_actor_id
        timestamp created_at
        timestamp updated_at
    }

    PATIENT_CATEGORY_HISTORY {
        uuid category_history_id PK
        uuid patient_id FK
        string previous_category
        string new_category
        timestamp changed_at
        uuid changed_by_actor_id
    }
```

    `UNIVERSITY_IDENTITY.university_identifier` represents the actual verified university-issued
    identifier, not merely a flag that a credential was presented. It remains distinct from the Patient
    UUID. The approved alternate key is `(identity_category, university_identifier)` across all
    retained records; this project policy does not assert UDM's administrative policy.

Account and role entities are intentionally excluded from this baseline. Future authorized operations may
reference the Patient through a separately approved account association, but the Patient must not depend
on Account. Future patient-specific appointments, physical visits, queue entries, medical requirements,
and other history are planned to reference the stable `Patient.patientId`; those operational models are
outside this proposal and are not represented as implemented entities in this ERD.

## Technical design review

These are logical recommendations for later implementation review, not physical schema approval:

- **UUIDs:** Generated UUID primary keys avoid embedding personal or operational identifiers in Patient
  identity. The generator location (application or database) remains a physical implementation decision.
- **Data types:** PostgreSQL `UUID` is appropriate for model IDs; `TEXT` for names, the controlled Sex
  code, contact number,
  email, categories, and identifiers; `DATE` for date of birth; and `TIMESTAMPTZ` for event and audit
  timestamps. Contact number must remain text. No text length limits are proposed. For Sex, propose
  `TEXT NOT NULL` with a database `CHECK` constraint restricting values to `MALE` and `FEMALE`, plus
  backend validation enforcing the same uppercase values. Do not define a default.
- **Required/nullable values:** Patient required and optional attributes are listed in the data
  dictionary. Verification timestamps/actors are nullable until verified and actor identity is available.
  `previousCategory` may be nullable only if an initial-classification history row is approved.
- **Foreign keys and deletion:** `UniversityIdentity.patientId` and `PatientCategoryHistory.patientId`
  reference Patient. Future patient-specific operations should reference its UUID. Avoid cascade deletion
  of history; final foreign-key deletion behavior awaits the retention/disposal policy.
- **Uniqueness:** No personal-field uniqueness constraint is proposed. Permanently enforce
  `UNIQUE (identity_category, university_identifier)` for all retained UniversityIdentity records;
  never release or transfer an assigned identifier. This project policy does not claim independent
  verification of UDM administrative policy.
- **Search indexes (recommendation):** Review actual Patient History smart-filter query patterns before
  adding indexes. Non-unique indexes on name fields may help candidate retrieval; they must not turn
  search results into identity proof. Do not index every sensitive field by default. If an
  admission/application number is stored, index and uniqueness behavior depend on its approved lifecycle.
- **Timestamps:** Use timezone-aware timestamps for events and retain the established UTC storage /
  Asia-Manila presentation convention. Do not represent date of birth as a timestamp.
- **Category history:** Changing `Patient.currentCategory` and appending its transition should be atomic.
  History should not be updated or deleted as an ordinary correction path; correction and audit policy
  remains for later approval.
- **Node/Express boundary:** Follow the existing modular architecture: validate request shape and
  authorize Clinic Personnel at the API boundary, then perform patient lookup, confirmation, and
  category/identity changes in a domain service with a transaction where multiple records change.
  Patient History search must be staff-authorized and must not log returned personal data.
- **Normalization:** Keep name components in Patient and assemble display names as needed. Do not duplicate
  full name, credential photographs, or other unnecessary patient attributes.
- **Prisma 8 review:** The server manifest declares Prisma packages at `^8.0.1`. Static inspection found
  the current Prisma config imports `prisma7Schema`, while `schema.prisma` declares the
  `prisma-client-js` generator. This review does not establish whether that combination is supported by
  the declared Prisma 8 toolchain. Verify it against the project’s actual Prisma 8 documentation/tooling
  before schema work; do not assume classic generation commands or Prisma 7 behavior.
- **PostgreSQL capability:** The checked-in Prisma config declares `postgres18` as a required capability.
  This is not evidence that the installed server meets it. Confirm the actual server version before
  schema/migration work; no database connection was made for this review.

## Patient data dictionary

Types below are logical proposals to clarify data shape, not final Prisma declarations. No length
limits are proposed. The Sex values are approved for this project scope; required means the value is
required for a Patient record.

| Field | Description | Required? | Proposed logical type | Notes |
| --- | --- | --- | --- | --- |
| `patientId` | Stable internal patient identity | Yes | Generated UUID | Primary key; not derived from personal information |
| `firstName` | Patient's first name | Yes | Text | Stored separately; not unique |
| `middleName` | Patient's middle name | No | Nullable text | Null or empty allowed |
| `lastName` | Patient's last name | Yes | Text | Stored separately; not unique |
| `suffix` | Name suffix, if applicable | No | Nullable text | Null or empty allowed |
| `dateOfBirth` | Patient's date of birth | Yes | Date-only | Not a timestamp; not an identity-matching key |
| `sex` | Sex value declared or documented during clinic registration for clinic recordkeeping | Yes | PostgreSQL `TEXT NOT NULL` | Only `MALE` or `FEMALE`; uppercase; proposed `CHECK (sex IN ('MALE', 'FEMALE'))` and matching backend validation; no default; not gender identity |
| `contactNumber` | Patient contact number | Yes | Text | Preserves leading zeros and international dialing prefixes |
| `emailAddress` | Patient email address, if available | No | Nullable text | Null or empty allowed; no email account is assumed |
| `currentCategory` | Current approved patient category | Yes | Controlled text value | `STUDENT`, `ADMISSION_APPLICANT`, `FACULTY`, or `UNIVERSITY_EMPLOYEE` |
| `createdAt` | Patient record creation time | Yes | `TIMESTAMPTZ` | Audit metadata |
| `updatedAt` | Latest Patient record update time | Yes | `TIMESTAMPTZ` | Audit metadata |

No personal field is unique. Names, date of birth, contact number, and email address must not alone or
in combination trigger automatic identity matching or merging. The Patient UUID is the sole internal
patient identity.

### Sex field decision

The user approved the following final decision for the current project scope:

- `Patient.sex` records the sex value declared or documented during clinic registration for clinic
  recordkeeping; it is not gender identity.
- The field is required. Clinic Personnel must select the value provided or documented during
  registration before completing Patient registration.
- The only permitted values are `MALE` and `FEMALE`, stored consistently in uppercase.
- Do not infer a value from a name, appearance, identity document number, or other unrelated personal
  information. Do not assign a default.

**Proposed database design:** PostgreSQL `TEXT NOT NULL` with a `CHECK` constraint conceptually
enforcing `sex IN ('MALE', 'FEMALE')`. Backend validation must enforce the same two uppercase values.
No lookup table or additional model is needed. This is a design proposal only; no SQL or Prisma schema
was changed.

Existing values must remain valid under the approved two-value set. Corrections must be deliberate and
authorized; the system must not silently change historical patient information. No separate Sex
correction/history model is proposed unless a future approved requirement establishes that need.

### UniversityIdentity attributes

| Field | Description | Required? | Proposed logical type | Notes |
| --- | --- | --- | --- | --- |
| `universityIdentityId` | Stable credential-record identity | Yes | Generated UUID | Primary key |
| `patientId` | Owning Patient | Yes | UUID foreign key | Each identity belongs to one Patient |
| `identityCategory` | Credential category | Yes | Controlled text value | `STUDENT`, `FACULTY`, or `UNIVERSITY_EMPLOYEE` |
| `universityIdentifier` | Actual university-issued identifier retained after manual credential verification | Yes | `TEXT` | Confidential; unique permanently within `identityCategory`; never reassigned or transferred; used by authorized Clinic Personnel to locate returning Patients |
| `verificationStatus` | Current manual inspection status | Yes | Controlled text value | Allowed lifecycle values unresolved |
| `verifiedAt` | Time the credential was manually verified | No until verified | `TIMESTAMPTZ` | Required when status is verified |
| `verifiedByActorId` | Responsible Clinic Personnel actor | No until actor model is available | UUID foreign key, target unresolved | Must identify the responsible authorized actor when verified |
| `createdAt` | Record creation time | Yes | `TIMESTAMPTZ` | Audit metadata |
| `updatedAt` | Latest record update time | Yes | `TIMESTAMPTZ` | Audit metadata |

Each Patient may have zero or more UniversityIdentity records, and each UniversityIdentity belongs to
exactly one Patient. No credential image is stored. Permanently enforce the composite uniqueness of
`(identityCategory, universityIdentifier)` across historical and current records, not only active records.
Do not change the owner of an assigned identifier.

### PatientCategoryHistory attributes

| Field | Description | Required? | Proposed logical type | Notes |
| --- | --- | --- | --- | --- |
| `categoryHistoryId` | Stable category-transition event identity | Yes | Generated UUID | Primary key |
| `patientId` | Patient whose category changed | Yes | UUID foreign key | Each event belongs to one Patient |
| `previousCategory` | Category before the transition | Conditional | Controlled text value | Nullable only if initial-classification rows are chosen |
| `newCategory` | Category after the transition | Yes | Controlled text value | One of the four approved patient categories |
| `changedAt` | Time the category change occurred | Yes | `TIMESTAMPTZ` | Timezone-aware event time |
| `changedByActorId` | Responsible actor | Pending actor model | Nullable UUID foreign key, target unresolved | Record actor when supported by approved authorization/audit design |

Each Patient may have zero or more PatientCategoryHistory records, and each history event belongs to
exactly one Patient. Whether to write an initial-category row and the corresponding `previousCategory`
nullability remain open. Category transition rows are append-only; a category correction workflow is not
defined.

## Four patient categories

| Category | Representation | University identity |
| --- | --- | --- |
| `STUDENT` | `Patient.currentCategory = STUDENT` | Optional record of type `STUDENT` after manual credential inspection |
| `ADMISSION_APPLICANT` | `Patient.currentCategory = ADMISSION_APPLICANT` | No university identity required |
| `FACULTY` | `Patient.currentCategory = FACULTY` | Optional record of type `FACULTY` after manual credential inspection |
| `UNIVERSITY_EMPLOYEE` | `Patient.currentCategory = UNIVERSITY_EMPLOYEE` | Optional record of type `UNIVERSITY_EMPLOYEE` after manual credential inspection |

Category is not an authentication role. The system roles remain Patient, Clinic Personnel, and Clinic
Administrator.

## Manual university credential workflow

1. A student, faculty member, or university employee presents their university-issued credential.
2. Authorized Clinic Personnel manually inspect the presented credential.
3. Personnel identify the actual relevant identifier: student number, faculty ID or university-issued
   faculty identifier, or employee ID or university-issued employee identifier.
4. Personnel search for an existing Patient using the verified identifier and confirm any possible
   match, or create a Patient when appropriate. A match is not automatic identity confirmation.
5. Personnel associate the actual identifier and affiliation type with the correct Patient in
   `UniversityIdentity`.
6. Personnel record the verification timestamp and responsible verification details according to the
   approved system design; the verifying actor/account relationship remains unresolved.
7. Authorized Clinic Personnel can subsequently use the stored identifier to locate a returning
   Patient, while manually confirming the correct record if results are ambiguous.

Only after manual inspection is the actual university-issued identifier retained as verified
UniversityIdentity data. No university API or directory integration is assumed, and no ID is invented
or generated by the system.

## Admission applicant smart-filter workflow

If an admission/application number is available, personnel may use it to search for an existing Patient.
If no number is available, personnel use the existing Patient History smart filter to find possible
matches.

The smart filter is staff-assisted lookup:

- it does not verify identity;
- it does not merge records;
- a matching name is insufficient proof;
- personnel must manually confirm the person before reuse;
- uncertain matches must remain separate until authorized identity confirmation is available.

No `ApplicantIdentity` entity is required by the current workflow. The admission/application number and
lookup behavior can remain an unresolved implementation detail unless future approved requirements
require durable separate applicant identity records or lifecycle rules.
An admission/application number is not a student number and does not require a `UniversityIdentity`
record.

## Applicant-to-student continuity

When an applicant becomes a student:

1. locate the applicant by admission/application number when available, or use the staff-assisted
   Patient History smart filter; manually confirm the match;
2. preserve the existing `Patient` UUID;
3. manually verify the presented student credential and record its actual student number in a new or
   appropriate `UniversityIdentity` of type `STUDENT`;
4. change `currentCategory` from `ADMISSION_APPLICANT` to `STUDENT`;
5. append a `PatientCategoryHistory` row for the change;
6. preserve all prior clinic visits and historical records.

Enrollment or category change must not create a replacement Patient.
The admission/application number must not be treated as the student number. Names and other personal
information must not trigger automatic matching or merging.

## Records not included

The baseline excludes Account and authentication, roles and permissions, registration requests,
appointments and slots, queues and visits, medical requirements, notifications, reporting, and
`ApplicantIdentity`. Those remain separate future phases.

## Finalized decisions

- `Patient` is independent of Account.
- `Patient` uses a generated UUID.
- Required personal information: first name, last name, date of birth, sex, and contact number.
- Optional personal information: middle name, suffix, and email address.
- Name components are stored separately; a full name is derived for display when needed.
- Names, dates of birth, contact numbers, and email addresses are not unique identity keys or automatic
  match/merge criteria.
- University identifiers are unique within their approved namespace, but do not replace the Patient UUID
  or authorize automatic matching or merging.
- Date of birth is date-only; contact number is text.
- The approved Sex definition is the declared or documented value at clinic registration for clinic
  recordkeeping; it is not gender identity.
- The required Sex field permits only `MALE` and `FEMALE`, stored uppercase, with no default or inference.
- There are four patient categories.
- Category is separate from authentication role.
- `UniversityIdentity` replaces university-directory integration assumptions.
- Authorized Clinic Personnel manually verify university credentials and retain the actual
  university-issued identifier on `UniversityIdentity`; identifiers are permanently unique within
  their namespace and are never reassigned to another Patient.
- Admission applicants may exist without university credentials or accounts.
- The smart filter is lookup assistance, not identity verification or merging.
- Applicant-to-student continuity preserves the Patient and appends category history.
- Historical patient records are preserved.
- Physical `UDM-C` references and online `STU` references remain separate.
- Annual medical requirements remain physically submitted, tracked, and potentially displayed in the
  patient portal under a future approved requirement model.
- A Patient must not be hard-deleted merely because a lifecycle changes or account access ends.

## Unresolved decisions

The remaining decisions include admission/application-number storage and lifecycle; UniversityIdentity
verification/credential-state lifecycle and handling of distinct replacement identifiers for the same
Patient; verification actor
relationship; Patient/Account and identity/history cardinalities; UUID generation ownership; retention,
archival, and disposal; Prisma 8 schema/config compatibility; and the actual PostgreSQL server
capability. Their rationale, required confirmation, and implementation impact follow.

## Phase 05.02 Implementation Readiness

| Remaining issue | What remains unresolved and why it matters | Confirm before implementation | Classification and scope |
| --- | --- | --- | --- |
| UUID generation ownership | The primary key must be a generated UUID, but whether generation is performed by the application or database affects defaults and Prisma mapping. | Confirm the UUID generation owner while reviewing the physical schema. | **Deferrable** for logical design; resolve before implementing physical UUID defaults. |
| Admission/application number | No storage location, format, lifecycle, or reissue rule is approved. It affects number-based Patient lookup but does not justify a separate `ApplicantIdentity` by default. | Confirm whether the number is persisted, its scope/lifecycle, and whether it can be reissued. | **Deferrable** for the core Patient structure; **blocking** for number-based lookup. The approved staff-assisted smart filter remains an identification path. |
| UniversityIdentity verification/credential lifecycle | Allowed verification states and handling of a distinct replacement identifier for the same Patient remain open. These affect status checks and how historical records are preserved, but do not allow an identifier to be reassigned to another Patient. | Confirm verification states and how additional identifiers issued to the same Patient are represented and retired without overwriting prior ownership. | **Blocking** for credential-state constraints and lifecycle transitions; permanent namespace-scoped uniqueness and no reassignment are resolved. |
| Verification actor/account relationship | The actor model and whether a responsible actor is an Account or another personnel identity are not finalized. Verification must remain attributable. | Approve the actor reference and require an authorized actor when marking an identity verified. | **Blocking** for enabling the verified workflow/audit FK. It is deferrable for unverified credential capture and the independent Patient table. |
| Retention, archival, and disposal | No institutional period or archival/anonymization/deletion process is approved. This affects deletion behavior and long-term handling of patient-linked history. | Obtain the applicable institutional policy before implementing disposal or archival automation. | **Deferrable** for initial model creation if records are preserved and no automatic deletion is implemented; **blocking** for disposal automation and production retention rules. |
| PostgreSQL server capability | The current config requires PostgreSQL 18 capability, but the actual server version is unverified. | Verify the target development server version without assuming the config proves compatibility. | **Environmental verification** before schema/migration execution. |
| Remaining relationship cardinalities | Account-to-Patient association, multiple active identities of one category, whether initial category is recorded in history, and actor optionality outside verified status are undecided. Each choice affects nullable FKs, uniqueness, and history constraints. | Confirm each cardinality before implementing its corresponding FK/unique/check constraints. | **Blocking** for the affected relationship constraints; core Patient columns and the required Patient-to-child ownership direction can be reviewed independently. |
| Prisma 8 schema/config compatibility | Manifest version is `^8.0.1`, but the config helper name is `prisma7Schema` and schema generator is `prisma-client-js`; static review cannot prove compatibility. | Validate the configuration and generator against the actual supported Prisma 8 toolchain, without assuming older commands. | **Blocking** for Prisma schema generation/migrations; does not alter this logical proposal. |

### Resolved Phase 05.01 decisions

| Decision | Approved outcome | Status | Implementation implication |
| --- | --- | --- | --- |
| Patient Sex allowed values | Required declared/documented clinic-registration value; only `MALE` or `FEMALE`; uppercase; no default | **RESOLVED** | Specify PostgreSQL `TEXT NOT NULL` with `CHECK (sex IN ('MALE', 'FEMALE'))` and matching backend validation. |
| UniversityIdentity identifier storage | Store the actual university-issued identifier after manual credential verification by authorized Clinic Personnel | **RESOLVED** | Include required `university_identifier TEXT` and verification details; permanent namespace-scoped uniqueness is resolved separately by Decision 03. |
| Decision 03: identifier uniqueness and reassignment | Permanently unique within the `identityCategory` namespace; historical ownership stays with the Patient and identifiers are never reassigned or transferred | **RESOLVED** | Propose `UNIQUE (identity_category, university_identifier)` across all retained UniversityIdentity records. This is the system's policy, not independently verified UDM administrative policy. |

### Readiness outcome

**Not ready for operational Phase 05.01 completion or Phase 05.02 implementation.** The contract and
additive migration source exist, and the Prisma 8 contract workflow was verified. The migration has not
been applied because the application role lacks the required database-level CREATE privilege. Obtain an
approved migration role, apply and verify the migration, and resolve blocking policy decisions before
enabling affected workflows. Deferrable items remain subject to their listed approval boundaries.
