import { Router } from 'express'
import { getAuthConfig } from '../../config/env.js'
import { authenticate } from '../../middleware/authenticate.js'
import { requireTrustedOrigin } from '../../middleware/require-trusted-origin.js'
import { signIn, signOut } from './auth.service.js'
import { HttpError } from '../../utils/http-error.js'

const roles = new Set(['PATIENT', 'CLINIC_PERSONNEL', 'CLINIC_ADMINISTRATOR'])
const router = Router()

function readLoginInput(body) {
  const { identifier, password, role } = body ?? {}
  if (
    typeof identifier !== 'string' ||
    identifier.trim().length < 1 ||
    identifier.length > 200 ||
    typeof password !== 'string' ||
    password.length < 1 ||
    password.length > 1024 ||
    typeof role !== 'string' ||
    !roles.has(role)
  ) {
    throw new HttpError(400, 'AUTH_INPUT_INVALID', 'Enter your account details and choose a portal.')
  }

  return { identifier, password, role }
}

router.post('/login', requireTrustedOrigin, async (request, response, next) => {
  try {
    const input = readLoginInput(request.body)
    const result = await signIn({
      ...input,
      remoteAddress: request.ip || 'unknown',
    })
    const config = getAuthConfig()

    response.cookie(config.cookieName, result.token, {
      expires: result.expiresAt,
      httpOnly: true,
      path: '/',
      sameSite: 'lax',
      secure: config.cookieSecure,
    })
    response.status(200).json({ user: result.principal, expiresAt: result.expiresAt })
  } catch (error) {
    next(error)
  }
})

router.get('/session', authenticate, (request, response) => {
  response.status(200).json({ user: request.auth })
})

router.post('/logout', requireTrustedOrigin, authenticate, async (request, response, next) => {
  try {
    await signOut(request.auth)
    const config = getAuthConfig()
    response.clearCookie(config.cookieName, {
      path: '/',
      sameSite: 'lax',
      secure: config.cookieSecure,
    })
    response.status(204).end()
  } catch (error) {
    next(error)
  }
})

export { router as authRouter }
