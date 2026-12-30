import { createHash, randomBytes } from 'node:crypto'
import argon2 from 'argon2'
import { db } from '../../prisma/db.js'
import { getAuthConfig } from '../../config/env.js'
import { HttpError } from '../../utils/http-error.js'
import { createLoginThrottle } from './login-throttle.js'

const roles = ['PATIENT', 'CLINIC_PERSONNEL', 'CLINIC_ADMINISTRATOR']
const dummyPasswordHash = argon2.hash(randomBytes(32).toString('hex'), {
  type: argon2.argon2id,
})
const throttle = createLoginThrottle({
  maximumAttempts: getAuthConfig().loginMaxAttempts,
  windowMilliseconds: getAuthConfig().loginWindowSeconds * 1000,
})

function digestToken(token) {
  return createHash('sha256').update(token).digest('hex')
}

export function normalizeLoginIdentifier(identifier) {
  return identifier.trim().normalize('NFKC').toLowerCase()
}

async function writeLoginAudit(action) {
  await db.orm.public.AuditLog.create({
    action,
    targetType: 'AUTHENTICATION',
    targetId: null,
  })
}

async function readRolePermissions(role) {
  const assignments = await db.orm.public.RolePermission.where({ role }).all()
  const permissions = await Promise.all(
    assignments.map((assignment) =>
      db.orm.public.Permission.where({ permissionId: assignment.permissionId }).first(),
    ),
  )

  return permissions.filter(Boolean).map((permission) => permission.code)
}

async function readPrincipal(account, session) {
  const assignments = await db.orm.public.AccountRole.where({
    accountId: account.accountId,
    active: true,
  }).all()
  const assignedRoles = assignments.map((assignment) => assignment.role)

  if (!assignedRoles.includes(session.activeRole)) return null

  return {
    accountId: account.accountId,
    displayName: account.displayName,
    activeRole: session.activeRole,
    roles: assignedRoles,
    permissions: await readRolePermissions(session.activeRole),
    patientId: account.patientId,
    developmentAccount: account.developmentAccount,
    sessionId: session.sessionId,
  }
}

export async function authenticateToken(token) {
  if (!token || token.length > 200) return null

  const session = await db.orm.public.AccountSession.where({
    tokenHash: digestToken(token),
  }).first()
  if (!session || session.revokedAt || session.expiresAt <= new Date()) return null

  const account = await db.orm.public.Account.where({ accountId: session.accountId }).first()
  if (!account || !account.enabled) return null

  if (account.developmentAccount && !getAuthConfig().demoModeEnabled) return null
  if (!account.developmentAccount && getAuthConfig().demoModeEnabled) return null

  return readPrincipal(account, session)
}

export async function signIn({ identifier, password, role, remoteAddress }) {
  const config = getAuthConfig()
  if (!config.localCredentialsEnabled) {
    throw new HttpError(
      503,
      'AUTH_PROVIDER_UNAVAILABLE',
      'Sign-in is not configured for this environment.',
    )
  }

  if (!roles.includes(role)) {
    throw new HttpError(400, 'ROLE_SELECTION_INVALID', 'Choose an available portal.')
  }

  const normalizedIdentifier = normalizeLoginIdentifier(identifier)
  const throttleKey = `${remoteAddress}:${normalizedIdentifier}`

  if (throttle.isBlocked(throttleKey)) {
    await writeLoginAudit('AUTH_LOGIN_THROTTLED')
    throw new HttpError(429, 'AUTH_LOGIN_THROTTLED', 'Too many sign-in attempts. Try again later.')
  }

  const account = await db.orm.public.Account.where({
    loginIdentifier: normalizedIdentifier,
  }).first()
  const [credential, assignment] = account
    ? await Promise.all([
        db.orm.public.PasswordCredential.where({ accountId: account.accountId }).first(),
        db.orm.public.AccountRole.where({
          accountId: account.accountId,
          role,
          active: true,
        }).first(),
      ])
    : [null, null]
  const storedHash = credential?.passwordHash || (await dummyPasswordHash)
  const passwordMatches = await argon2.verify(storedHash, password)
  const allowedAccountMode =
    account &&
    (config.demoModeEnabled ? account.developmentAccount : !account.developmentAccount)

  if (
    !account ||
    !credential ||
    !passwordMatches ||
    !account.enabled ||
    !assignment ||
    !allowedAccountMode
  ) {
    throttle.recordFailure(throttleKey)
    await writeLoginAudit('AUTH_LOGIN_FAILURE')
    throw new HttpError(401, 'AUTH_INVALID_CREDENTIALS', 'Sign-in failed. Check your details and portal.')
  }

  throttle.reset(throttleKey)
  const token = randomBytes(32).toString('base64url')
  const now = new Date()
  const expiresAt = new Date(now.getTime() + config.sessionTtlHours * 60 * 60 * 1000)
  let session

  await db.transaction(async (transaction) => {
    session = await transaction.orm.public.AccountSession.create({
      accountId: account.accountId,
      tokenHash: digestToken(token),
      activeRole: role,
      expiresAt,
      lastUsedAt: now,
    })
    await transaction.orm.public.AuditLog.create({
      actorAccountId: account.accountId,
      action: 'AUTH_LOGIN_SUCCESS',
      targetType: 'ACCOUNT_SESSION',
      targetId: session.sessionId,
    })
  })

  const principal = await readPrincipal(account, session)
  return { token, expiresAt, principal }
}

export async function signOut(principal) {
  const revokedAt = new Date()

  await db.transaction(async (transaction) => {
    await transaction.orm.public.AccountSession.update({ revokedAt }).where({
      sessionId: principal.sessionId,
      revokedAt: null,
    })
    await transaction.orm.public.AuditLog.create({
      actorAccountId: principal.accountId,
      action: 'AUTH_LOGOUT',
      targetType: 'ACCOUNT_SESSION',
      targetId: principal.sessionId,
    })
  })
}
