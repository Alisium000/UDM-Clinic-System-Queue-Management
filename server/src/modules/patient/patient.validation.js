import { HttpError } from '../../utils/http-error.js'

export const patientCategories = [
  'STUDENT',
  'ADMISSION_APPLICANT',
  'FACULTY',
  'UNIVERSITY_EMPLOYEE',
]
export const identityCategories = ['STUDENT', 'FACULTY', 'UNIVERSITY_EMPLOYEE']

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
const identityCategoryForPatientCategory = {
  STUDENT: 'STUDENT',
  FACULTY: 'FACULTY',
  UNIVERSITY_EMPLOYEE: 'UNIVERSITY_EMPLOYEE',
}

function readText(value, field, { optional = false, maximum = 120 } = {}) {
  if (optional && (value === undefined || value === null || value === '')) return null
  if (typeof value !== 'string' || value.trim().length === 0 || value.length > maximum) {
    throw new HttpError(400, 'PATIENT_INPUT_INVALID', `Enter a valid ${field}.`)
  }

  return value.trim()
}

export function validatePatientId(value) {
  if (typeof value !== 'string' || !uuidPattern.test(value)) {
    throw new HttpError(400, 'PATIENT_ID_INVALID', 'The Patient identifier is invalid.')
  }

  return value
}

export function validatePatientInput(body) {
  const input = body ?? {}
  const category = input.category
  if (!patientCategories.includes(category)) {
    throw new HttpError(400, 'PATIENT_CATEGORY_INVALID', 'Choose a valid Patient category.')
  }

  const dateOfBirth = readText(input.dateOfBirth, 'date of birth', { maximum: 10 })
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateOfBirth)) {
    throw new HttpError(400, 'PATIENT_DATE_INVALID', 'Enter a valid date of birth.')
  }
  const dateValue = new Date(`${dateOfBirth}T00:00:00.000Z`)
  if (Number.isNaN(dateValue.getTime()) || dateValue.toISOString().slice(0, 10) !== dateOfBirth) {
    throw new HttpError(400, 'PATIENT_DATE_INVALID', 'Enter a valid date of birth.')
  }

  const sex = input.sex
  if (sex !== 'MALE' && sex !== 'FEMALE') {
    throw new HttpError(400, 'PATIENT_SEX_INVALID', 'Select MALE or FEMALE.')
  }

  const patient = {
    firstName: readText(input.firstName, 'first name'),
    middleName: readText(input.middleName, 'middle name', { optional: true }),
    lastName: readText(input.lastName, 'last name'),
    suffix: readText(input.suffix, 'suffix', { optional: true }),
    dateOfBirth,
    sex,
    mobileNumber: readText(input.mobileNumber, 'mobile number', { maximum: 80 }),
    emailAddress: readText(input.emailAddress, 'email address', {
      optional: true,
      maximum: 254,
    }),
    category,
  }
  const identityInput = input.universityIdentity

  if (identityInput === undefined || identityInput === null) {
    return { patient, identity: null }
  }
  if (
    typeof identityInput !== 'object' ||
    Array.isArray(identityInput) ||
    identityInput.category !== identityCategoryForPatientCategory[category]
  ) {
    throw new HttpError(
      400,
      'PATIENT_IDENTITY_CATEGORY_INVALID',
      'The university identity category must match the Patient category.',
    )
  }

  return {
    patient,
    identity: {
      identityCategory: identityInput.category,
      universityIdentifier: readText(identityInput.identifier, 'university identifier', {
        maximum: 200,
      }),
    },
  }
}

export function validateCategory(value) {
  if (!patientCategories.includes(value)) {
    throw new HttpError(400, 'PATIENT_CATEGORY_INVALID', 'Choose a valid Patient category.')
  }
  return value
}

export function validateIdentityInput(body) {
  const input = body ?? {}
  if (!identityCategories.includes(input.category)) {
    throw new HttpError(400, 'PATIENT_IDENTITY_CATEGORY_INVALID', 'Choose a valid identity category.')
  }

  return {
    identityCategory: input.category,
    universityIdentifier: readText(input.identifier, 'university identifier', { maximum: 200 }),
  }
}

export function validateReversalReason(value) {
  return readText(value, 'verification reversal reason', { maximum: 500 })
}

export function normalizeUniversityIdentifier(identifier) {
  return identifier.trim().normalize('NFKC').toUpperCase()
}
