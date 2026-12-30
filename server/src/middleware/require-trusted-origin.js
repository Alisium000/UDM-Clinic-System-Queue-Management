import { getAuthConfig } from '../config/env.js'
import { HttpError } from '../utils/http-error.js'

export function requireTrustedOrigin(request, _response, next) {
  const origin = request.get('origin')
  const config = getAuthConfig()

  if (!origin || !config.trustedOrigins.has(origin)) {
    return next(new HttpError(403, 'ORIGIN_NOT_ALLOWED', 'This request origin is not allowed.'))
  }

  return next()
}
