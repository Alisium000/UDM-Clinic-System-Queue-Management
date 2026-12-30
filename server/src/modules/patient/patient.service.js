import { db } from '../../prisma/db.js'
import { HttpError } from '../../utils/http-error.js'
import {
  normalizeUniversityIdentifier,
  patientCategories,
} from './patient.validation.js'

const applicantCategory = 'ADMISSION_APPLICANT'

function auditEvent(transaction, { actorAccountId, action, targetType, targetId }) {
  return transaction.orm.public.AuditLog.create({
    actorAccountId,
    action,
    targetType,
    targetId,
  })
}

async function readPatient(transaction, patientId) {
  const patient = await transaction.orm.public.Patient.first({ patientId })
  if (!patient) throw new HttpError(404, 'PATIENT_NOT_FOUND', 'Patient record was not found.')
  return patient
}

async function lockPatientForCategoryChange(transaction, patientId) {
  const patient = await transaction.orm.public.Patient.where({ patientId })
    .forNoKeyUpdate()
    .first()
  if (!patient) throw new HttpError(404, 'PATIENT_NOT_FOUND', 'Patient record was not found.')
}

async function lockPatient(transaction, patientId) {
  const patient = await transaction.orm.public.Patient.where({ patientId })
    .forNoKeyUpdate()
    .first()
  if (!patient) throw new HttpError(404, 'PATIENT_NOT_FOUND', 'Patient record was not found.')
  return patient
}

async function lockIdentity(transaction, identityId) {
  return transaction.orm.public.UniversityIdentity.where({
    universityIdentityId: identityId,
  })
    .forNoKeyUpdate()
    .first()
}

async function ensureUniversityIdentifierUnassigned(transaction, category, identifier) {
  const existing = await transaction.orm.public.UniversityIdentity.where({
    identityCategory: category,
    normalizedIdentifier: normalizeUniversityIdentifier(identifier),
  }).first()
  if (existing) {
    throw new HttpError(
      409,
      'UNIVERSITY_IDENTIFIER_ALREADY_ASSIGNED',
      'This university identifier is already retained in the system.',
    )
  }
}

function assertValidCategorySet(categories) {
  if (
    !Array.isArray(categories) ||
    categories.length < 1 ||
    categories.some((category) => !patientCategories.includes(category)) ||
    new Set(categories).size !== categories.length
  ) {
    throw new HttpError(400, 'PATIENT_CATEGORIES_INVALID', 'Choose one or more unique Patient categories.')
  }

  if (!categories.includes(applicantCategory) || categories.length === 1) return
  throw new HttpError(
    409,
    'PATIENT_CATEGORY_COMBINATION_INVALID',
    'Admission applicants cannot have another active Patient category.',
  )
}

export async function listPatients({ limit, offset }) {
  return db.orm.public.Patient.select('patientId', 'firstName', 'middleName', 'lastName', 'suffix')
    .include('categoryAssignments', (assignments) => assignments.select('category', 'active'))
    .orderBy((patient) => patient.lastName.asc())
    .limit(limit)
    .offset(offset)
    .all()
}

export async function readPatientDetails(patientId) {
  const patient = await db.orm.public.Patient.include('categoryAssignments').include(
    'categoryHistory',
    (history) => history.orderBy((event) => event.occurredAt.asc()),
  ).include('universityIdentities', (identities) =>
    identities.include('verificationHistory', (history) =>
      history.orderBy((event) => event.occurredAt.asc()),
    ),
  ).first({ patientId })

  if (!patient) throw new HttpError(404, 'PATIENT_NOT_FOUND', 'Patient record was not found.')
  return patient
}

export async function readOwnPatient(principal) {
  if (!principal.patientId) {
    throw new HttpError(404, 'PATIENT_NOT_LINKED', 'No Patient record is linked to this account.')
  }

  const patient = await db.orm.public.Patient.include('categoryAssignments').first({
    patientId: principal.patientId,
  })
  if (!patient) throw new HttpError(404, 'PATIENT_NOT_FOUND', 'Patient record was not found.')
  return patient
}

export async function createPatient({ patient, identity }, actorAccountId) {
  return db.transaction(async (transaction) => {
    const created = await transaction.orm.public.Patient.create({
      firstName: patient.firstName,
      middleName: patient.middleName,
      lastName: patient.lastName,
      suffix: patient.suffix,
      dateOfBirth: patient.dateOfBirth,
      sex: patient.sex,
      mobileNumber: patient.mobileNumber,
      emailAddress: patient.emailAddress,
    })
    const assignment = await transaction.orm.public.PatientCategoryAssignment.create({
      patientId: created.patientId,
      category: patient.category,
    })
    await transaction.orm.public.PatientCategoryHistory.create({
      patientId: created.patientId,
      assignmentId: assignment.assignmentId,
      category: patient.category,
      action: 'ACTIVATED',
      actorAccountId,
    })

    if (identity) {
      const normalizedIdentifier = normalizeUniversityIdentifier(identity.universityIdentifier)
      await ensureUniversityIdentifierUnassigned(
        transaction,
        identity.identityCategory,
        identity.universityIdentifier,
      )
      const createdIdentity = await transaction.orm.public.UniversityIdentity.create({
        patientId: created.patientId,
        identityCategory: identity.identityCategory,
        universityIdentifier: identity.universityIdentifier,
        normalizedIdentifier,
      })
      await auditEvent(transaction, {
        actorAccountId,
        action: 'PATIENT_IDENTITY_CREATED',
        targetType: 'UNIVERSITY_IDENTITY',
        targetId: createdIdentity.universityIdentityId,
      })
    }

    await auditEvent(transaction, {
      actorAccountId,
      action: 'PATIENT_CREATED',
      targetType: 'PATIENT',
      targetId: created.patientId,
    })
    return created
  })
}

export async function replacePatientCategories(patientId, categories, actorAccountId) {
  assertValidCategorySet(categories)

  return db.transaction(async (transaction) => {
    await lockPatientForCategoryChange(transaction, patientId)
    const assignments = await transaction.orm.public.PatientCategoryAssignment.where({
      patientId,
    }).all()
    const activeAssignments = assignments.filter((assignment) => assignment.active)
    const currentlyActive = new Set(activeAssignments.map((assignment) => assignment.category))
    const nextActive = new Set(categories)

    for (const assignment of activeAssignments) {
      if (nextActive.has(assignment.category)) continue
      const deactivatedAt = new Date()
      await transaction.orm.public.PatientCategoryAssignment.update({
        active: false,
        deactivatedAt,
      }).where({ assignmentId: assignment.assignmentId })
      await transaction.orm.public.PatientCategoryHistory.create({
        patientId,
        assignmentId: assignment.assignmentId,
        category: assignment.category,
        action: 'DEACTIVATED',
        actorAccountId,
      })
    }

    for (const category of categories) {
      if (currentlyActive.has(category)) continue
      const previousAssignment = assignments.find((item) => item.category === category)
      const assignment = previousAssignment
        ? await transaction.orm.public.PatientCategoryAssignment.update({
            active: true,
            activatedAt: new Date(),
            deactivatedAt: null,
          }).where({ assignmentId: previousAssignment.assignmentId })
        : await transaction.orm.public.PatientCategoryAssignment.create({
            patientId,
            category,
          })
      await transaction.orm.public.PatientCategoryHistory.create({
        patientId,
        assignmentId: assignment.assignmentId,
        category,
        action: 'ACTIVATED',
        actorAccountId,
      })
    }

    await auditEvent(transaction, {
      actorAccountId,
      action: 'PATIENT_CATEGORIES_REPLACED',
      targetType: 'PATIENT',
      targetId: patientId,
    })
    return categories
  })
}

export async function linkAccountToPatient(patientId, accountId, actorAccountId) {
  return db.transaction(async (transaction) => {
    await lockPatient(transaction, patientId)
    const account = await transaction.orm.public.Account.where({ accountId })
      .forNoKeyUpdate()
      .first()
    if (!account) throw new HttpError(404, 'ACCOUNT_NOT_FOUND', 'Account was not found.')
    const patientRole = await transaction.orm.public.AccountRole.where({
      accountId,
      role: 'PATIENT',
      active: true,
    }).first()
    if (!patientRole) {
      throw new HttpError(
        409,
        'ACCOUNT_PATIENT_ROLE_REQUIRED',
        'The account must have an active Patient role before linking.',
      )
    }
    if (account.patientId) {
      throw new HttpError(409, 'ACCOUNT_ALREADY_LINKED', 'This account is already linked to a Patient.')
    }
    const linkedAccount = await transaction.orm.public.Account.where({ patientId }).first()
    if (linkedAccount) {
      throw new HttpError(409, 'PATIENT_ALREADY_LINKED', 'This Patient is already linked to an account.')
    }

    await transaction.orm.public.Account.update({ patientId }).where({ accountId })
    await auditEvent(transaction, {
      actorAccountId,
      action: 'ACCOUNT_LINKED_TO_PATIENT',
      targetType: 'PATIENT',
      targetId: patientId,
    })
    return { patientId, accountId }
  })
}

export async function createUniversityIdentity(
  patientId,
  identity,
  actorAccountId,
) {
  return db.transaction(async (transaction) => {
    await readPatient(transaction, patientId)
    const categoryAssignment = await transaction.orm.public.PatientCategoryAssignment.where({
      patientId,
      category: identity.identityCategory,
      active: true,
    }).first()
    if (!categoryAssignment) {
      throw new HttpError(
        409,
        'PATIENT_IDENTITY_CATEGORY_INACTIVE',
        'The Patient must have an active category matching this identity.',
      )
    }
    const activeIdentity = await transaction.orm.public.UniversityIdentity.where({
      patientId,
      identityCategory: identity.identityCategory,
      recordStatus: 'ACTIVE',
    }).first()
    if (activeIdentity) {
      throw new HttpError(
        409,
        'PATIENT_IDENTITY_EXISTS',
        'An active identity in this category already exists for this Patient.',
      )
    }
    await ensureUniversityIdentifierUnassigned(
      transaction,
      identity.identityCategory,
      identity.universityIdentifier,
    )

    const created = await transaction.orm.public.UniversityIdentity.create({
      patientId,
      identityCategory: identity.identityCategory,
      universityIdentifier: identity.universityIdentifier,
      normalizedIdentifier: normalizeUniversityIdentifier(identity.universityIdentifier),
    })
    await auditEvent(transaction, {
      actorAccountId,
      action: 'PATIENT_IDENTITY_CREATED',
      targetType: 'UNIVERSITY_IDENTITY',
      targetId: created.universityIdentityId,
    })
    return created
  })
}

export async function replaceUniversityIdentity(
  patientId,
  identityId,
  identity,
  actorAccountId,
) {
  return db.transaction(async (transaction) => {
    await readPatient(transaction, patientId)
    const previous = await lockIdentity(transaction, identityId)
    if (!previous || previous.patientId !== patientId || previous.recordStatus !== 'ACTIVE') {
      throw new HttpError(404, 'PATIENT_IDENTITY_NOT_FOUND', 'Active Patient identity was not found.')
    }
    if (previous.identityCategory !== identity.identityCategory) {
      throw new HttpError(
        400,
        'PATIENT_IDENTITY_CATEGORY_INVALID',
        'Replacement identities must use the same category.',
      )
    }
    await ensureUniversityIdentifierUnassigned(
      transaction,
      identity.identityCategory,
      identity.universityIdentifier,
    )

    const replacement = await transaction.orm.public.UniversityIdentity.create({
      patientId,
      identityCategory: identity.identityCategory,
      universityIdentifier: identity.universityIdentifier,
      normalizedIdentifier: normalizeUniversityIdentifier(identity.universityIdentifier),
      recordStatus: 'INACTIVE',
    })
    const supersededAt = new Date()
    await transaction.orm.public.UniversityIdentity.update({
      recordStatus: 'SUPERSEDED',
      supersededAt,
      replacedByIdentityId: replacement.universityIdentityId,
    }).where({ universityIdentityId: identityId })
    await transaction.orm.public.UniversityIdentity.update({
      recordStatus: 'ACTIVE',
    }).where({ universityIdentityId: replacement.universityIdentityId })
    await auditEvent(transaction, {
      actorAccountId,
      action: 'PATIENT_IDENTITY_REPLACED',
      targetType: 'UNIVERSITY_IDENTITY',
      targetId: identityId,
    })
    return replacement
  })
}

export async function verifyUniversityIdentity(patientId, identityId, actorAccountId) {
  return db.transaction(async (transaction) => {
    const identity = await lockIdentity(transaction, identityId)
    if (!identity || identity.patientId !== patientId || identity.recordStatus !== 'ACTIVE') {
      throw new HttpError(404, 'PATIENT_IDENTITY_NOT_FOUND', 'Active Patient identity was not found.')
    }
    if (identity.verificationStatus === 'VERIFIED') {
      throw new HttpError(409, 'PATIENT_IDENTITY_ALREADY_VERIFIED', 'This identity is already verified.')
    }

    const verifiedAt = new Date()
    await transaction.orm.public.UniversityIdentity.update({
      verificationStatus: 'VERIFIED',
      verifiedAt,
      verifiedByAccountId: actorAccountId,
    }).where({ universityIdentityId: identityId })
    await transaction.orm.public.UniversityIdentityVerificationHistory.create({
      universityIdentityId: identityId,
      actorAccountId,
      action: 'VERIFIED',
    })
    await auditEvent(transaction, {
      actorAccountId,
      action: 'PATIENT_IDENTITY_VERIFIED',
      targetType: 'UNIVERSITY_IDENTITY',
      targetId: identityId,
    })
  })
}

export async function reverseUniversityIdentityVerification(
  patientId,
  identityId,
  reason,
  actorAccountId,
) {
  return db.transaction(async (transaction) => {
    const identity = await lockIdentity(transaction, identityId)
    if (!identity || identity.patientId !== patientId || identity.recordStatus !== 'ACTIVE') {
      throw new HttpError(404, 'PATIENT_IDENTITY_NOT_FOUND', 'Active Patient identity was not found.')
    }
    if (identity.verificationStatus !== 'VERIFIED') {
      throw new HttpError(409, 'PATIENT_IDENTITY_NOT_VERIFIED', 'This identity is not verified.')
    }

    await transaction.orm.public.UniversityIdentity.update({
      verificationStatus: 'UNVERIFIED',
      verifiedAt: null,
      verifiedByAccountId: null,
    }).where({ universityIdentityId: identityId })
    await transaction.orm.public.UniversityIdentityVerificationHistory.create({
      universityIdentityId: identityId,
      actorAccountId,
      action: 'REVERSED',
      reason,
    })
    await auditEvent(transaction, {
      actorAccountId,
      action: 'PATIENT_IDENTITY_VERIFICATION_REVERSED',
      targetType: 'UNIVERSITY_IDENTITY',
      targetId: identityId,
    })
  })
}
