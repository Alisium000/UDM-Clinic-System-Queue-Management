# Phase 05.01 - Patient Data Model Proposal

## Status

This document proposes the logical patient identity baseline for Phase 05.01. It is documentation and
design only. It does not create Prisma models, database tables, migrations, routes, or application code.

The proposal is ready for user review, but the physical database schema remains blocked until it is
explicitly approved.

## Purpose and scope

This proposal defines only the logical patient-identity baseline. It covers `Patient`,
`UniversityIdentity`, and `PatientCategoryHistory`. Accounts, authentication, registration requests,
appointments, queues, visits, and medical requirements remain separate future concerns. This document
does not approve their implementation or a physical schema.

## Approved baseline rules

- Patient identity is durable, UUID-based, and independent of Account or credentials.
- `Patient.sex` records the value declared or documented during clinic registration for clinic
  registration and recordkeeping. It represents sex, not gender identity.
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
  gender identity. Its allowed values remain to be confirmed.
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
- Names, date of birth, contact number, email address, and university identifiers are not unique
  patient identity keys.
- No automatic identity match or merge may rely on any one or combination of those personal fields.
- The generated Patient UUID remains the internal patient identity.

**Validation**

- `currentCategory` must be one of the four approved values.
- Required personal fields must be present; optional fields may be null or empty. Input normalization
  and field-specific validation details remain implementation considerations, not additional policy.
- Store date of birth as a date-only value and contact number as text.
- `sex` must be supplied or documented through the clinic registration and verification process. Do
  not infer it from a name, appearance, identity number, or other personal information, and do not
  assign a default.
- Its definition is approved, but do not invent allowed values; the value set requires confirmation.
- If no value has been supplied or documented, the required Patient registration remains incomplete.
  Do not create a substitute `UNKNOWN`, `UNSPECIFIED`, or similar value without approval.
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

`UniversityIdentity` records the university credential information retained for a patient after
authorized Clinic Personnel manually inspect a presented student, faculty, or employee credential.
It is not a directory, university database copy, or external identity source.

**Important fields**

- `universityIdentityId`: generated UUID primary key.
- `patientId`: foreign key to `Patient`.
- `identityCategory`: `STUDENT`, `FACULTY`, or `UNIVERSITY_EMPLOYEE`.
- `universityIdentifier`: the minimum identifier required to identify the credential.
- `verificationStatus`: verification state; exact allowed lifecycle values remain an implementation
  decision.
- `verifiedAt`: timestamp of manual verification.
- `verifiedByActorId`: reference to authorized Clinic Personnel, subject to the later account/actor
  model.

**Primary key**

- Generated UUID `universityIdentityId`.

**Relationships and cardinality**

- Many `UniversityIdentity` records may belong to one `Patient`; this representation permits history
  and avoids assuming identifier reissuance rules.
- `patientId` is a required foreign key.
- `verifiedByActorId` is unresolved until the personnel/actor model is approved. A verified record must
  have a responsible actor once verification is enabled; an unverified record may have no verifying actor.
- Whether multiple active identities of the same category may belong to one Patient remains open.

**Uniqueness constraints**

- `universityIdentityId` is unique.
- Identifier uniqueness, namespace rules, and handling of identifier reissuance remain unresolved.
- The proposed logical model does not assume that a university identifier can be globally unique.
- Verification data must not be used to automatically create or merge patients.

**Validation**

- Student, faculty, and employee categories may use this model.
- Admission applicants have no required university identity.
- A verified identity requires `verifiedAt` and an authorized verifying actor in the implemented
  workflow.
- `UniversityIdentity` must record manual inspection. It must never claim automated official-directory
  validation.
- No credential photographs or scans are stored.

**Privacy**

- University identifiers are confidential.
- Only minimum required credential information is stored.
- Access is restricted to authorized Clinic Personnel and, when account linkage is approved, the
  patient's own authorized account view.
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
  timestamps. Contact number must remain text. No text length limits are proposed. A database
  constraint for Sex cannot be finalized until its allowed values are approved.
- **Required/nullable values:** Patient required and optional attributes are listed in the data
  dictionary. Verification timestamps/actors are nullable until verified and actor identity is available.
  `previousCategory` may be nullable only if an initial-classification history row is approved.
- **Foreign keys and deletion:** `UniversityIdentity.patientId` and `PatientCategoryHistory.patientId`
  reference Patient. Future patient-specific operations should reference its UUID. Avoid cascade deletion
  of history; final foreign-key deletion behavior awaits the retention/disposal policy.
- **Uniqueness:** Primary keys are required. No uniqueness constraint is proposed for personal fields or
  university identifiers until lifecycle and reissue decisions are confirmed.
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

Types below are logical proposals to clarify data shape, not final PostgreSQL or Prisma declarations.
No length limits or enumerated Sex values are invented. Required means the value is required for a
Patient record; it does not define an institutional verification policy.

| Field | Description | Required? | Proposed logical type | Notes |
| --- | --- | --- | --- | --- |
| `patientId` | Stable internal patient identity | Yes | Generated UUID | Primary key; not derived from personal information |
| `firstName` | Patient's first name | Yes | Text | Stored separately; not unique |
| `middleName` | Patient's middle name | No | Nullable text | Null or empty allowed |
| `lastName` | Patient's last name | Yes | Text | Stored separately; not unique |
| `suffix` | Name suffix, if applicable | No | Nullable text | Null or empty allowed |
| `dateOfBirth` | Patient's date of birth | Yes | Date-only | Not a timestamp; not an identity-matching key |
| `sex` | Value declared or documented during clinic registration for clinic recordkeeping | Yes | Controlled text value; allowed-value constraint pending | Sex, not gender identity; do not infer or default; value set requires institutional confirmation |
| `contactNumber` | Patient contact number | Yes | Text | Preserves leading zeros and international dialing prefixes |
| `emailAddress` | Patient email address, if available | No | Nullable text | Null or empty allowed; no email account is assumed |
| `currentCategory` | Current approved patient category | Yes | Controlled text value | `STUDENT`, `ADMISSION_APPLICANT`, `FACULTY`, or `UNIVERSITY_EMPLOYEE` |
| `createdAt` | Patient record creation time | Yes | `TIMESTAMPTZ` | Audit metadata |
| `updatedAt` | Latest Patient record update time | Yes | `TIMESTAMPTZ` | Audit metadata |

No personal field is unique. Names, date of birth, contact number, and email address must not alone or
in combination trigger automatic identity matching or merging. The Patient UUID is the sole internal
patient identity.

### Sex field decision

The approved definition is: `Patient.sex` records the sex value declared or documented during clinic
registration for the clinic's registration and recordkeeping process. It is not gender identity. The
value must come from the registration/verification process; it must not be inferred or silently defaulted.

No approved value set was found in the reviewed project requirements, business rules, workflows, or
forms. The shared on-site form currently collects a visitor name, category, visit purpose, and (for an
applicant) an optional admission reference; the account registration preview collects university
identifier, name, and category. Neither form contains a Sex field or defines its values. These are
development previews, not institutional policy: [OnsiteRegistrationPreview.jsx](../../client/src/features/patient/OnsiteRegistrationPreview.jsx)
and [RegistrationPage.jsx](../../client/src/pages/account/RegistrationPage.jsx). The written
[business rules](../requirements/business-rules.md) and [functional requirements](../requirements/functional-requirements.md)
also do not define a value set.

The following are candidate options for institutional review, not selected or approved values:

| Candidate | Illustrative set | Registration, validation, reporting, and history implications |
| --- | --- | --- |
| A. Two-value controlled set | `FEMALE`, `MALE` | Straightforward validation and reporting. It cannot record a documented value outside this set; personnel need an approved resolution path rather than choosing an inaccurate value. Keep existing codes stable if the set later expands; do not remap historical records silently. |
| B. Expanded controlled set | `FEMALE`, `MALE`, plus any further values explicitly confirmed for the clinic's registration source (for example, `INTERSEX` only if confirmed) | Can represent a broader set of documented values. The institution must confirm each code and source mapping before validation and reporting; preserve previously stored codes and do not reclassify historical records without an approved mapping. |
| C. Expanded set with a non-response state | Candidate B plus a distinct `NOT_RECORDED`-type value, only if explicitly approved | Allows a record to represent absent/unconfirmed source data, but that code means “no value recorded,” not a sex value. Reports must distinguish it from actual values. If information is later confirmed, correction of the old record needs an approved history/audit rule; the code must never be silently assigned as a default. |

No candidate has been chosen. Candidate C's non-response code is not approved merely by appearing here.
Until confirmation, missing or unconfirmed Sex information leaves the required Patient registration
incomplete; do not use a placeholder or infer a value.

The proposed logical/database type is `TEXT`, with a controlled allowed-value constraint once the value
set is confirmed. A direct controlled column is the simplest option for a small, stable list. Server-side
validation plus a database constraint can reject invalid values at both application and persistence
boundaries. Exact Prisma 8 mapping and constraint syntax must be validated during the later physical
schema phase.

A lookup table would support centrally managed labels, activation state, and relationships to other
metadata, but adds a model, joins, and lifecycle rules. It is not justified unless the approved values
need independent administration or metadata. **Recommendation, not approval:** prefer a direct
constrained text field if the confirmed set is small and stable; revisit a lookup table only if a concrete
maintenance requirement warrants it.

Allowed-value changes should not silently rewrite historical Patient records or change the meaning of
existing stored codes. Prefer stable codes; add or retire values through reviewed, versioned migrations
while retaining codes already used by records. Any mapping/reclassification of historical values needs
an explicitly approved rule and audit. No separate Sex history model is proposed; whether corrections
to an individual Patient's recorded Sex require history is not approved by this phase.

### UniversityIdentity attributes

| Field | Description | Required? | Proposed logical type | Notes |
| --- | --- | --- | --- | --- |
| `universityIdentityId` | Stable credential-record identity | Yes | Generated UUID | Primary key |
| `patientId` | Owning Patient | Yes | UUID foreign key | Each identity belongs to one Patient |
| `identityCategory` | Credential category | Yes | Controlled text value | `STUDENT`, `FACULTY`, or `UNIVERSITY_EMPLOYEE` |
| `universityIdentifier` | Relevant identifier shown on the credential | Yes | Text | Confidential; uniqueness and reissue rules unresolved |
| `verificationStatus` | Current manual inspection status | Yes | Controlled text value | Allowed lifecycle values unresolved |
| `verifiedAt` | Time the credential was manually verified | No until verified | `TIMESTAMPTZ` | Required when status is verified |
| `verifiedByActorId` | Responsible Clinic Personnel actor | No until actor model is available | UUID foreign key, target unresolved | Must identify the responsible authorized actor when verified |
| `createdAt` | Record creation time | Yes | `TIMESTAMPTZ` | Audit metadata |
| `updatedAt` | Latest record update time | Yes | `TIMESTAMPTZ` | Audit metadata |

Each Patient may have zero or more UniversityIdentity records, and each UniversityIdentity belongs to
exactly one Patient. No credential image is stored. A unique constraint on `universityIdentifier` or
an active-identity constraint is not approved.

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

1. A student presents student credentials or a student ID; faculty present faculty/university
   credentials or a faculty ID; university employees present employee/university credentials or an
   employee ID.
2. Authorized Clinic Personnel inspect the credential.
3. Personnel search for an existing `Patient` or register a new `Patient`.
4. Personnel record the minimum university identifier and identity category.
5. Personnel mark the identity verified only after manual inspection.
6. The system records the verification timestamp and responsible personnel reference when that
   actor model is available.

This process is manual evidence inspection. It does not imply that the system validated the
credential against an official university source.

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

## Applicant-to-student continuity

When an applicant becomes a student:

1. preserve the existing `Patient`;
2. attach a verified `UniversityIdentity` of type `STUDENT`;
3. change `currentCategory` from `ADMISSION_APPLICANT` to `STUDENT`;
4. append a `PatientCategoryHistory` row for the change;
5. preserve all prior clinic visits and historical records.

Enrollment or category change must not create a replacement Patient.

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
- Names, dates of birth, contact numbers, email addresses, and university identifiers are not unique
  identity keys or automatic match/merge criteria.
- Date of birth is date-only; contact number is text.
- The approved Sex definition is the declared or documented value at clinic registration for clinic
  recordkeeping; it is not gender identity.
- The Sex field is required, but no allowed-value set is approved; no default or inferred value is permitted.
- There are four patient categories.
- Category is separate from authentication role.
- `UniversityIdentity` replaces university-directory integration assumptions.
- University credential verification is manual by Clinic Personnel.
- Admission applicants may exist without university credentials or accounts.
- The smart filter is lookup assistance, not identity verification or merging.
- Applicant-to-student continuity preserves the Patient and appends category history.
- Historical patient records are preserved.
- Physical `UDM-C` references and online `STU` references remain separate.
- Annual medical requirements remain physically submitted, tracked, and potentially displayed in the
  patient portal under a future approved requirement model.
- A Patient must not be hard-deleted merely because a lifecycle changes or account access ends.

## Unresolved decisions

The remaining decisions are the Sex allowed-value set and change/correction handling; admission/application-number storage and
lifecycle; university identifier uniqueness, reissue, and credential-state lifecycle; verification actor
relationship; Patient/Account and identity/history cardinalities; UUID generation ownership; retention,
archival, and disposal; Prisma 8 schema/config compatibility; and the actual PostgreSQL server
capability. Their rationale, required confirmation, and implementation impact follow.

## Phase 05.02 Implementation Readiness

| Remaining issue | What remains unresolved and why it matters | Confirm before implementation | Classification and scope |
| --- | --- | --- | --- |
| Sex allowed values and correction/history handling | The field definition is approved, but no allowed values or process for correcting/reclassifying prior values is. Without these, validation constraints and historical mappings would be invented. | Confirm the allowed value set, whether an explicit non-response state is permitted, and how later code/value changes or individual corrections are handled. | **Blocking** for the Sex database constraint and validation. The field remains required; do not default or infer a value. |
| UUID generation ownership | The primary key must be a generated UUID, but whether generation is performed by the application or database affects defaults and Prisma mapping. | Confirm the UUID generation owner while reviewing the physical schema. | **Deferrable** for logical design; resolve before implementing physical UUID defaults. |
| Admission/application number | No storage location, format, lifecycle, or reissue rule is approved. It affects number-based Patient lookup but does not justify a separate `ApplicantIdentity` by default. | Confirm whether the number is persisted, its scope/lifecycle, and whether it can be reissued. | **Deferrable** for the core Patient structure; **blocking** for number-based lookup. The approved staff-assisted smart filter remains an identification path. |
| University identifier uniqueness and reissue lifecycle | Namespace, cross-category uniqueness, and reissue handling are unknown; a unique constraint could incorrectly prevent valid history or allow collisions if omitted. | Confirm identifier scope, uniqueness, and reissue rules before adding uniqueness constraints or automated conflict behavior. | **Blocking** for uniqueness/conflict constraints; base credential capture can be modeled without assuming uniqueness. |
| UniversityIdentity status and credential lifecycle | The allowed verification states and handling of replaced, superseded, or no-longer-valid credentials are not approved. These affect status checks, timestamp/actor requirements, and preservation of prior evidence. | Confirm the status lifecycle and when a credential record remains current or historical. | **Blocking** for verified-state constraints and lifecycle transitions; it can be deferred for Patient-only implementation. |
| Verification actor/account relationship | The actor model and whether a responsible actor is an Account or another personnel identity are not finalized. Verification must remain attributable. | Approve the actor reference and require an authorized actor when marking an identity verified. | **Blocking** for enabling the verified workflow/audit FK. It is deferrable for unverified credential capture and the independent Patient table. |
| Retention, archival, and disposal | No institutional period or archival/anonymization/deletion process is approved. This affects deletion behavior and long-term handling of patient-linked history. | Obtain the applicable institutional policy before implementing disposal or archival automation. | **Deferrable** for initial model creation if records are preserved and no automatic deletion is implemented; **blocking** for disposal automation and production retention rules. |
| PostgreSQL server capability | The current config requires PostgreSQL 18 capability, but the actual server version is unverified. | Verify the target development server version without assuming the config proves compatibility. | **Environmental verification** before schema/migration execution. |
| Remaining relationship cardinalities | Account-to-Patient association, multiple active identities of one category, whether initial category is recorded in history, and actor optionality outside verified status are undecided. Each choice affects nullable FKs, uniqueness, and history constraints. | Confirm each cardinality before implementing its corresponding FK/unique/check constraints. | **Blocking** for the affected relationship constraints; core Patient columns and the required Patient-to-child ownership direction can be reviewed independently. |
| Prisma 8 schema/config compatibility | Manifest version is `^8.0.1`, but the config helper name is `prisma7Schema` and schema generator is `prisma-client-js`; static review cannot prove compatibility. | Validate the configuration and generator against the actual supported Prisma 8 toolchain, without assuming older commands. | **Blocking** for Prisma schema generation/migrations; does not alter this logical proposal. |

### Readiness outcome

**Not ready for Phase 05.02 implementation.** The Patient identity fields and the three-model logical
structure are prepared for user review, but this proposal is not approved by this review. Resolve the
blocking decisions for the affected constraints and verification behavior, verify PostgreSQL and Prisma
toolchain compatibility, and obtain the user's explicit approval before physical schema work. Deferrable
items must remain unimplemented until their listed scope is approved.
