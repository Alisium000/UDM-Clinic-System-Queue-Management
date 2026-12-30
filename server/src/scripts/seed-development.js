import argon2 from 'argon2'
import { getAuthConfig } from '../config/env.js'
import { db } from '../prisma/db.js'
import { normalizeLoginIdentifier } from '../modules/auth/auth.service.js'
import { validatePatientInput } from '../modules/patient/patient.validation.js'

const permissionDefinitions = [
  ['patients:read', 'Read Patient records'],
  ['patients:create', 'Create Patient records'],
  ['patients:manage-categories', 'Manage Patient category assignments'],
  ['accounts:link-patient', 'Link a Patient-role account to a Patient'],
  ['patients:manage-identities', 'Create and replace university identities'],
  ['patients:verify-identities', 'Verify or reverse university identity verification'],
]

const rolePermissions = {
  PATIENT: [],
  CLINIC_PERSONNEL: permissionDefinitions.map(([code]) => code),
  CLINIC_ADMINISTRATOR: permissionDefinitions
    .filter(([code]) => code !== 'patients:verify-identities')
    .map(([code]) => code),
}

function requiredValue(name) {
  const value = process.env[name]?.trim()
  if (!value) throw new Error(`${name} is required to seed development accounts.`)
  return value
}

function readSeedSettings() {
  const accounts = [
    {
      identifier: requiredValue('DEMO_PATIENT_LOGIN'),
      password: requiredValue('DEMO_PATIENT_PASSWORD'),
      displayName: 'Patient Development',
      role: 'PATIENT',
    },
    {
      identifier: requiredValue('DEMO_PERSONNEL_LOGIN'),
      password: requiredValue('DEMO_PERSONNEL_PASSWORD'),
      displayName: 'Clinic Personnel Development',
      role: 'CLINIC_PERSONNEL',
    },
    {
      identifier: requiredValue('DEMO_ADMIN_LOGIN'),
      password: requiredValue('DEMO_ADMIN_PASSWORD'),
      displayName: 'Clinic Administrator Development',
      role: 'CLINIC_ADMINISTRATOR',
    },
  ]
  if (
    accounts.some(({ password }) => password === 'CHANGE_ME_LOCAL_ONLY' || password.length < 16) ||
    new Set(accounts.map(({ password }) => password)).size !== accounts.length
  ) {
    throw new Error(
      'Set a different local demo password of at least 16 characters for each account.',
    )
  }

  const patient = validatePatientInput({
    firstName: requiredValue('DEMO_PATIENT_FIRST_NAME'),
    middleName: process.env['DEMO_PATIENT_MIDDLE_NAME']?.trim() || null,
    lastName: requiredValue('DEMO_PATIENT_LAST_NAME'),
    suffix: process.env['DEMO_PATIENT_SUFFIX']?.trim() || null,
    dateOfBirth: requiredValue('DEMO_PATIENT_DATE_OF_BIRTH'),
    sex: requiredValue('DEMO_PATIENT_SEX'),
    mobileNumber: requiredValue('DEMO_PATIENT_MOBILE'),
    emailAddress: process.env['DEMO_PATIENT_EMAIL']?.trim() || null,
    category: 'STUDENT',
  }).patient

  return { accounts, patient }
}

async function createOrUpdateAccount(transaction, { identifier, passwordHash, displayName, role }) {
  const loginIdentifier = normalizeLoginIdentifier(identifier)
  let account = await transaction.orm.public.Account.where({ loginIdentifier }).first()
  if (account && !account.developmentAccount) {
    throw new Error('A non-development account uses a configured demo login identifier.')
  }

  const accountData = {
    loginIdentifier,
    displayName,
    enabled: true,
    developmentAccount: true,
  }
  account = account
    ? await transaction.orm.public.Account.update(accountData).where({
        accountId: account.accountId,
      })
    : await transaction.orm.public.Account.create(accountData)

  const credential = await transaction.orm.public.PasswordCredential.where({
    accountId: account.accountId,
  }).first()
  if (credential) {
    await transaction.orm.public.PasswordCredential.update({
      passwordHash,
      algorithm: 'argon2id',
    }).where({ credentialId: credential.credentialId })
    const revokedAt = new Date()
    const sessions = await transaction.orm.public.AccountSession.where({
      accountId: account.accountId,
      revokedAt: null,
    }).all()
    for (const session of sessions) {
      await transaction.orm.public.AccountSession.update({ revokedAt }).where({
        sessionId: session.sessionId,
      })
    }
  } else {
    await transaction.orm.public.PasswordCredential.create({
      accountId: account.accountId,
      passwordHash,
      algorithm: 'argon2id',
    })
  }

  const existingRole = await transaction.orm.public.AccountRole.where({
    accountId: account.accountId,
    role,
  }).first()
  if (existingRole) {
    if (!existingRole.active) {
      await transaction.orm.public.AccountRole.update({ active: true }).where({
        accountRoleId: existingRole.accountRoleId,
      })
    }
  } else {
    await transaction.orm.public.AccountRole.create({ accountId: account.accountId, role })
  }

  return account
}

async function ensurePatientProfile(transaction, account, patientInput) {
  if (account.patientId) return

  const patient = await transaction.orm.public.Patient.create({
    firstName: patientInput.firstName,
    middleName: patientInput.middleName,
    lastName: patientInput.lastName,
    suffix: patientInput.suffix,
    dateOfBirth: patientInput.dateOfBirth,
    sex: patientInput.sex,
    mobileNumber: patientInput.mobileNumber,
    emailAddress: patientInput.emailAddress,
  })
  const assignment = await transaction.orm.public.PatientCategoryAssignment.create({
    patientId: patient.patientId,
    category: 'STUDENT',
  })
  await transaction.orm.public.PatientCategoryHistory.create({
    patientId: patient.patientId,
    assignmentId: assignment.assignmentId,
    category: 'STUDENT',
    action: 'ACTIVATED',
  })
  await transaction.orm.public.Account.update({ patientId: patient.patientId }).where({
    accountId: account.accountId,
  })
}

async function ensurePermissions(transaction) {
  const permissionIds = new Map()
  for (const [code, description] of permissionDefinitions) {
    let permission = await transaction.orm.public.Permission.where({ code }).first()
    if (!permission) {
      permission = await transaction.orm.public.Permission.create({ code, description })
    }
    permissionIds.set(code, permission.permissionId)
  }

  for (const [role, codes] of Object.entries(rolePermissions)) {
    for (const code of codes) {
      const permissionId = permissionIds.get(code)
      const grant = await transaction.orm.public.RolePermission.where({
        role,
        permissionId,
      }).first()
      if (!grant) await transaction.orm.public.RolePermission.create({ role, permissionId })
    }
  }
}

async function seed() {
  const config = getAuthConfig()
  if (config.isProduction || !config.demoModeEnabled) {
    throw new Error(
      'Development seed is permitted only when demo authentication is enabled locally.',
    )
  }

  const { accounts, patient } = readSeedSettings()
  const passwordHashes = await Promise.all(
    accounts.map(({ password }) => argon2.hash(password, { type: argon2.argon2id })),
  )
  const accountsWithHashes = accounts.map((account, index) => {
    const accountWithHash = { ...account, passwordHash: passwordHashes[index] }
    delete accountWithHash.password
    return accountWithHash
  })

  await db.transaction(async (transaction) => {
    const patientAccount = await createOrUpdateAccount(transaction, accountsWithHashes[0])
    await ensurePatientProfile(transaction, patientAccount, patient)
    await createOrUpdateAccount(transaction, accountsWithHashes[1])
    await createOrUpdateAccount(transaction, accountsWithHashes[2])
    await ensurePermissions(transaction)
  })
}

try {
  await seed()
  console.info('Development accounts and required permissions were seeded.')
} catch (error) {
  console.error('Development seed failed.', {
    name: error.name,
    code: error.code || 'SEED_FAILED',
  })
  process.exitCode = 1
} finally {
  await db.close()
}
