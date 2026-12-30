import { getAuthConfig } from '../config/env.js'
import { authenticateToken } from '../modules/auth/auth.service.js'
import { HttpError } from '../utils/http-error.js'

function readCookie(request, name) {
  const cookieHeader = request.get('cookie')
  if (!cookieHeader) return null

  for (const part of cookieHeader.split(';')) {
    const separator = part.indexOf('=')
    if (separator < 0) continue
    if (part.slice(0, separator).trim() === name) {
      return part.slice(separator + 1).trim()
    }
  }

  return null
}

export async function authenticate(request, response, next) {
  try {
    const config = getAuthConfig()
    const token = readCookie(request, config.cookieName)
    const principal = await authenticateToken(token)

    if (!principal) {
      if (token) response.clearCookie(config.cookieName, { path: '/', secure: config.cookieSecure })
      throw new HttpError(401, 'AUTH_REQUIRED', 'Sign in to continue.')
    }

    request.auth = principal
    return next()
  } catch (error) {
    return next(error)
  }
}
