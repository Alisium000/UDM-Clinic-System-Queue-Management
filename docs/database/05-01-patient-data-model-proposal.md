# Phase 05.01 - Patient Data Model Proposal

## Status

This document proposes the logical patient identity baseline for Phase 05.01. It is documentation and
design only. It does not create Prisma models, database tables, migrations, routes, or application code.

The proposal is ready for user review, but the physical database schema remains blocked until it is
explicitly approved.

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
- `displayName` or approved minimum name fields: personal clinic identity data used for staff lookup.
- `currentCategory`: one of `STUDENT`, `ADMISSION_APPLICANT`, `FACULTY`, or
  `UNIVERSITY_EMPLOYEE`.
- `createdAt`, `updatedAt`: audit timestamps.

The exact minimum set of name and contact fields is not specified here beyond what is already approved
for clinic lookup and patient communication. No unapproved personal fields are added.

**Primary key**

- Generated UUID `patientId`.

**Relationships**

- May exist with no account.
- May later have an optional account relationship, when the account model is approved.
- May have zero or more `UniversityIdentity` records.
- May have one or more `PatientCategoryHistory` records.
- Future patient-linked operational records, such as visits and requirements, should reference
  `Patient`, not a queue number or account.

**Uniqueness**

- `patientId` is unique.
- Names and university identifiers are not unique patient identity keys.
- No automatic merge rule may match patients by name alone.

**Validation**

- `currentCategory` must be one of the four approved values.
- Category changes must preserve the existing patient and create category history.
- A patient can be registered before, and remain usable without, an account.

**Privacy**

- Patient details are confidential.
- Access is restricted to authorized staff and the patient's own authorized account.
- Patient names and university identifiers must not appear in public queue displays or routine logs.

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
- `verificationStatus`: pending or verified are sufficient baseline states; exact lifecycle values
  remain an implementation decision.
- `verifiedAt`: timestamp of manual verification.
- `verifiedByActorId`: reference to authorized Clinic Personnel, subject to the later account/actor
  model.

**Primary key**

- Generated UUID `universityIdentityId`.

**Relationships**

- Many `UniversityIdentity` records may belong to one `Patient`; this representation permits history
  and avoids assuming identifier reissuance rules.
- `patientId` is a required foreign key.
- `verifiedByActorId` is optional until the personnel/account identity model is implemented.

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
- Access is restricted to authorized Clinic Personnel and approved patient account views.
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

**Relationships**

- Many history records belong to one `Patient`.
- The responsible actor is optional or unresolved until account authorization is modeled.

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
    PATIENT ||--o{ PATIENT_CATEGORY_HISTORY : "has"

    PATIENT {
        uuid patient_id PK
        string current_category
        text display_name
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
reference the Patient as an optional patient-to-account association or through role records, but the
Patient must not depend on Account.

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

1. The patient presents a student, faculty, or employee credential.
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
lookup behavior can remain an unresolved implementation field unless future approved requirements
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
- Names are not unique identifiers.
- There are four patient categories.
- Category is separate from authentication role.
- `UniversityIdentity` replaces university-directory integration assumptions.
- University credential verification is manual by Clinic Personnel.
- Admission applicants may exist without university credentials or accounts.
- The smart filter is lookup assistance, not identity verification or merging.
- Applicant-to-student continuity preserves the Patient and appends category history.
- Historical patient records are preserved.
- Physical `UDM-C` references and online `STU` references remain separate.
- Annual medical requirements remain physically submitted and tracked separately in a later phase.

## Unresolved decisions

- The exact minimum patient name and contact fields.
- Whether and how an admission/application number is stored for repeat lookup.
- University identifier uniqueness, namespace, and reissuance/lifecycle rules.
- Exact verified and unverified identity status values.
- Initial Account-to-Patient cardinality and linking details.
- Responsible actor reference details until the authorization/audit model is approved.
- Institutional retention and disposal periods.
- Required archival, anonymization, or deletion processes.
- Actual PostgreSQL server version compatibility with the current Prisma configuration.
- Credential lifecycle details not approved by the project or institution.
