import { HttpError } from '../utils/http-error.js'

export function requireRole(...allowedRoles) {
  return (request, _response, next) => {
    if (!request.auth || !allowedRoles.includes(request.auth.activeRole)) {
      return next(new HttpError(403, 'AUTH_FORBIDDEN', 'This portal is not available to this account.'))
    }

    return next()
  }
}

export function requirePermission(permissionCode) {
  return (request, _response, next) => {
    if (!request.auth?.permissions.includes(permissionCode)) {
      return next(new HttpError(403, 'AUTH_FORBIDDEN', 'You are not authorized to perform this action.'))
    }

    return next()
  }
}
