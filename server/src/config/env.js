import path from 'node:path'
import { fileURLToPath } from 'node:url'
import dotenv from 'dotenv'

const serverDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')

dotenv.config({ path: path.join(serverDirectory, '.env') })

if (process.env['NODE_ENV'] !== 'production') {
  dotenv.config({ path: path.join(serverDirectory, '.env.demo.local') })
}

function readPositiveInteger(name, fallback, { maximum = Number.MAX_SAFE_INTEGER } = {}) {
  const value = process.env[name]
  const parsed = value === undefined ? fallback : Number.parseInt(value, 10)

  if (!Number.isSafeInteger(parsed) || parsed <= 0 || parsed > maximum) {
    throw new Error(`${name} must be a positive integer no greater than ${maximum}.`)
  }

  return parsed
}

export function getAuthConfig() {
  const isProduction = process.env['NODE_ENV'] === 'production'
  const appOrigin = process.env['APP_ORIGIN'] || (isProduction ? '' : 'http://localhost:5173')
  const trustedOrigins = (process.env['AUTH_TRUSTED_ORIGINS'] || appOrigin)
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)
  const demoModeEnabled =
    !isProduction && (process.env['AUTH_DEMO_MODE'] || 'true').toLowerCase() === 'true'
  const localCredentialsEnabled =
    !isProduction ||
    (process.env['AUTH_LOCAL_CREDENTIALS_ENABLED'] || '').toLowerCase() === 'true'

  if (isProduction && (process.env['AUTH_DEMO_MODE'] || '').toLowerCase() === 'true') {
    throw new Error('Development demo authentication cannot be enabled in production.')
  }

  if (!appOrigin) {
    throw new Error('APP_ORIGIN must be configured for production.')
  }

  if (isProduction && !trustedOrigins.every((origin) => origin.startsWith('https://'))) {
    throw new Error('Production trusted origins must use HTTPS.')
  }

  return {
    appOrigin,
    trustedOrigins: new Set(trustedOrigins),
    cookieName: isProduction ? '__Host-udm-clinic-session' : 'udm_clinic_session',
    cookieSecure: isProduction,
    demoModeEnabled,
    localCredentialsEnabled,
    isProduction,
    sessionTtlHours: readPositiveInteger('AUTH_SESSION_TTL_HOURS', 8, { maximum: 24 }),
    loginMaxAttempts: readPositiveInteger('AUTH_MAX_LOGIN_ATTEMPTS', 5, { maximum: 100 }),
    loginWindowSeconds: readPositiveInteger('AUTH_LOGIN_WINDOW_SECONDS', 60, { maximum: 3600 }),
  }
}
