import { Router } from 'express'
import { authenticate } from '../../middleware/authenticate.js'
import { requirePermission, requireRole } from '../../middleware/authorize.js'
import { HttpError } from '../../utils/http-error.js'
import {
  createPatient,
  createUniversityIdentity,
  linkAccountToPatient,
  listPatients,
  readPatientDetails,
  readOwnPatient,
  replacePatientCategories,
  replaceUniversityIdentity,
  reverseUniversityIdentityVerification,
  verifyUniversityIdentity,
} from './patient.service.js'
import {
  validateIdentityInput,
  validatePatientId,
  validatePatientInput,
  validateReversalReason,
} from './patient.validation.js'

const router = Router()
router.use(authenticate)

function readPagination(query) {
  const parse = (value, fallback, maximum) => {
    if (value === undefined) return fallback
    if (typeof value !== 'string' || !/^\d+$/.test(value)) {
      throw new HttpError(400, 'PAGINATION_INVALID', 'Use non-negative integer pagination values.')
    }

    const parsed = Number(value)
    if (!Number.isSafeInteger(parsed) || parsed > maximum) {
      throw new HttpError(400, 'PAGINATION_INVALID', 'Pagination value is outside the allowed range.')
    }
    return parsed
  }

  return { limit: parse(query.limit, 50, 100), offset: parse(query.offset, 0, 100000) }
}

router.get('/me', requireRole('PATIENT'), async (request, response, next) => {
  try {
    response.status(200).json({ patient: await readOwnPatient(request.auth) })
  } catch (error) {
    next(error)
  }
})

router.get('/', requirePermission('patients:read'), async (request, response, next) => {
  try {
    response.status(200).json({ patients: await listPatients(readPagination(request.query)) })
  } catch (error) {
    next(error)
  }
})

router.get('/:patientId', requirePermission('patients:read'), async (request, response, next) => {
  try {
    const patientId = validatePatientId(request.params.patientId)
    response.status(200).json({ patient: await readPatientDetails(patientId) })
  } catch (error) {
    next(error)
  }
})

router.post('/', requirePermission('patients:create'), async (request, response, next) => {
  try {
    const input = validatePatientInput(request.body)
    const patient = await createPatient(input, request.auth.accountId)
    response.status(201).json({ patient })
  } catch (error) {
    next(error)
  }
})

router.post(
  '/:patientId/categories',
  requirePermission('patients:manage-categories'),
  async (request, response, next) => {
    try {
      const patientId = validatePatientId(request.params.patientId)
      const categories = request.body?.categories
      const result = await replacePatientCategories(
        patientId,
        categories,
        request.auth.accountId,
      )
      response.status(200).json({ categories: result })
    } catch (error) {
      next(error)
    }
  },
)

router.post(
  '/:patientId/account-link',
  requirePermission('accounts:link-patient'),
  async (request, response, next) => {
    try {
      const patientId = validatePatientId(request.params.patientId)
      const accountId = validatePatientId(request.body?.accountId)
      const link = await linkAccountToPatient(patientId, accountId, request.auth.accountId)
      response.status(200).json({ link })
    } catch (error) {
      next(error)
    }
  },
)

router.post(
  '/:patientId/identities',
  requirePermission('patients:manage-identities'),
  async (request, response, next) => {
    try {
      const patientId = validatePatientId(request.params.patientId)
      const identity = await createUniversityIdentity(
        patientId,
        validateIdentityInput(request.body),
        request.auth.accountId,
      )
      response.status(201).json({ identity })
    } catch (error) {
      next(error)
    }
  },
)

router.post(
  '/:patientId/identities/:identityId/replace',
  requirePermission('patients:manage-identities'),
  async (request, response, next) => {
    try {
      const patientId = validatePatientId(request.params.patientId)
      const identityId = validatePatientId(request.params.identityId)
      const identity = await replaceUniversityIdentity(
        patientId,
        identityId,
        validateIdentityInput(request.body),
        request.auth.accountId,
      )
      response.status(201).json({ identity })
    } catch (error) {
      next(error)
    }
  },
)

router.post(
  '/:patientId/identities/:identityId/verify',
  requirePermission('patients:verify-identities'),
  async (request, response, next) => {
    try {
      const patientId = validatePatientId(request.params.patientId)
      const identityId = validatePatientId(request.params.identityId)
      await verifyUniversityIdentity(patientId, identityId, request.auth.accountId)
      response.status(204).end()
    } catch (error) {
      next(error)
    }
  },
)

router.post(
  '/:patientId/identities/:identityId/reverse-verification',
  requirePermission('patients:verify-identities'),
  async (request, response, next) => {
    try {
      const patientId = validatePatientId(request.params.patientId)
      const identityId = validatePatientId(request.params.identityId)
      const reason = validateReversalReason(request.body?.reason)
      await reverseUniversityIdentityVerification(
        patientId,
        identityId,
        reason,
        request.auth.accountId,
      )
      response.status(204).end()
    } catch (error) {
      next(error)
    }
  },
)

export { router as patientRouter }
