import { randomBytes } from 'node:crypto'
import { mkdir, open, unlink } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import argon2 from 'argon2'
import { getAuthConfig } from '../config/env.js'
import { normalizeLoginIdentifier } from '../modules/auth/auth.service.js'
import { validatePatientInput } from '../modules/patient/patient.validation.js'
import { db } from '../prisma/db.js'

const targetAccounts = [
  {
    loginIdentifier: 'dev.patient',
    displayName: 'Patient Development',
    role: 'PATIENT',
  },
  {
    loginIdentifier: 'dev.personnel',
    displayName: 'Clinic Personnel Development',
    role: 'CLINIC_PERSONNEL',
  },
  {
    loginIdentifier: 'dev.admin',
    displayName: 'Clinic Administrator Development',
    role: 'CLINIC_ADMINISTRATOR',
  },
]

const credentialFilePath = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../../.local/development-account-credentials.txt',
)

function seedError(code, message) {
  const error = new Error(message)
  error.code = code
  return error
}

function requiredValue(environment, name) {
  const value = environment[name]?.trim()
  if (!value) {
    throw seedError('SEED_CONFIGURATION_INVALID', `${name} is required before seeding.`)
  }
  return value
}

export function readSeedSettings(environment = process.env) {
  const mobileNumber = requiredValue(environment, 'DEMO_PATIENT_MOBILE')
  const configuredPatient = {
    firstName: requiredValue(environment, 'DEMO_PATIENT_FIRST_NAME'),
    middleName: environment['DEMO_PATIENT_MIDDLE_NAME']?.trim() || null,
    lastName: requiredValue(environment, 'DEMO_PATIENT_LAST_NAME'),
    suffix: environment['DEMO_PATIENT_SUFFIX']?.trim() || null,
    dateOfBirth: requiredValue(environment, 'DEMO_PATIENT_DATE_OF_BIRTH'),
    sex: requiredValue(environment, 'DEMO_PATIENT_SEX'),
    mobileNumber,
    emailAddress: environment['DEMO_PATIENT_EMAIL']?.trim() || null,
    category: 'STUDENT',
  }

  let patient
  try {
    patient = validatePatientInput(configuredPatient).patient
  } catch {
    throw seedError(
      'SEED_CONFIGURATION_INVALID',
      'The configured development Patient details do not pass Patient validation.',
    )
  }

  return {
    accounts: targetAccounts.map((account) => ({
      ...account,
      loginIdentifier: normalizeLoginIdentifier(account.loginIdentifier),
    })),
    patient,
  }
}

export function getMissingTargetAccountIndexes(accounts) {
  return accounts.flatMap((account, index) => (account ? [] : [index]))
}

export function matchTargetAccounts(existingAccounts, targets) {
  return targets.map(({ loginIdentifier }) => {
    const matches = existingAccounts.filter(
      (account) => normalizeLoginIdentifier(account.loginIdentifier) === loginIdentifier,
    )
    if (matches.length > 1) {
      throw seedError(
        'SEED_STATE_CONFLICT',
        'Multiple existing accounts match a requested development login identifier.',
      )
    }
    return matches[0] ?? null
  })
}

function samePatientDetails(existing, expected) {
  return (
    existing.firstName === expected.firstName &&
    existing.middleName === expected.middleName &&
    existing.lastName === expected.lastName &&
    existing.suffix === expected.suffix &&
    patientDateOfBirth(existing.dateOfBirth) === expected.dateOfBirth &&
    existing.sex === expected.sex &&
    existing.mobileNumber === expected.mobileNumber &&
    existing.emailAddress === expected.emailAddress
  )
}

function normalizedPatientName(value) {
  return String(value ?? '')
    .trim()
    .normalize('NFKC')
    .toLowerCase()
}

function patientDateOfBirth(value) {
  return value instanceof Date ? value.toISOString().slice(0, 10) : String(value).slice(0, 10)
}

export function isPotentialPatientDuplicate(existing, expected) {
  return (
    normalizedPatientName(existing.firstName) === normalizedPatientName(expected.firstName) &&
    normalizedPatientName(existing.lastName) === normalizedPatientName(expected.lastName) &&
    patientDateOfBirth(existing.dateOfBirth) === expected.dateOfBirth
  )
}

async function findPotentialPatientDuplicates(transaction, patientInput) {
  const patients = await transaction.orm.public.Patient.all()
  return patients.filter((patient) => isPotentialPatientDuplicate(patient, patientInput))
}

function assertSeedConflict(condition, message) {
  if (condition) throw seedError('SEED_STATE_CONFLICT', message)
}

async function verifyExistingAccount(
  transaction,
  account,
  specification,
  patientInput,
  matchingPatients,
) {
  assertSeedConflict(
    !account.developmentAccount ||
      !account.enabled ||
      account.displayName !== specification.displayName,
    `Existing ${specification.loginIdentifier} account does not match the expected development account.`,
  )

  const [credential, roles] = await Promise.all([
    transaction.orm.public.PasswordCredential.where({ accountId: account.accountId }).first(),
    transaction.orm.public.AccountRole.where({ accountId: account.accountId }).all(),
  ])
  assertSeedConflict(
    !credential ||
      credential.algorithm !== 'argon2id' ||
      !credential.passwordHash.startsWith('$argon2id$'),
    `Existing ${specification.loginIdentifier} account has no recognized Argon2id credential.`,
  )
  assertSeedConflict(
    roles.length !== 1 || roles[0].role !== specification.role || !roles[0].active,
    `Existing ${specification.loginIdentifier} account does not have exactly its approved role.`,
  )

  if (specification.role !== 'PATIENT') {
    assertSeedConflict(
      account.patientId !== null,
      `Existing ${specification.loginIdentifier} account is unexpectedly linked to a Patient.`,
    )
    return
  }

  assertSeedConflict(
    !account.patientId,
    'The existing dev.patient account is not linked to a Patient.',
  )
  const [patient, assignments, history, identities] = await Promise.all([
    transaction.orm.public.Patient.where({ patientId: account.patientId }).first(),
    transaction.orm.public.PatientCategoryAssignment.where({
      patientId: account.patientId,
    }).all(),
    transaction.orm.public.PatientCategoryHistory.where({ patientId: account.patientId }).all(),
    transaction.orm.public.UniversityIdentity.where({ patientId: account.patientId }).all(),
  ])

  assertSeedConflict(
    !patient || !samePatientDetails(patient, patientInput),
    'The existing dev.patient link does not match the configured development Patient.',
  )
  assertSeedConflict(
    assignments.length !== 1 || assignments[0].category !== 'STUDENT' || !assignments[0].active,
    'The existing development Patient does not have exactly one active STUDENT category.',
  )
  assertSeedConflict(
    history.length !== 1 ||
      history[0].assignmentId !== assignments[0].assignmentId ||
      history[0].category !== 'STUDENT' ||
      history[0].action !== 'ACTIVATED',
    'The existing development Patient category history does not match the seed contract.',
  )
  assertSeedConflict(
    identities.length !== 0 ||
      matchingPatients.length !== 1 ||
      matchingPatients[0].patientId !== account.patientId,
    'The development Patient has an unexpected identity or duplicate matching record.',
  )
}

function createCredentials(accounts) {
  return Promise.all(
    accounts.map(async (account) => {
      const password = randomBytes(32).toString('base64url')
      const passwordHash = await argon2.hash(password, { type: argon2.argon2id })
      return { ...account, password, passwordHash }
    }),
  )
}

async function removeCredentialFile(filePath) {
  try {
    await unlink(filePath)
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }
}

export async function writeCredentialHandoff(credentials, filePath = credentialFilePath) {
  await mkdir(path.dirname(filePath), { recursive: true, mode: 0o700 })
  let file
  let created = false

  try {
    file = await open(filePath, 'wx', 0o600)
    created = true
    const lines = [
      'Temporary UDM Clinic development account credentials',
      'Keep this file private. It is ignored by Git and must be deleted after secure transfer.',
      '',
      ...credentials.flatMap(({ loginIdentifier, password }) => [
        `Login: ${loginIdentifier}`,
        `Password: ${password}`,
        '',
      ]),
    ]
    await file.writeFile(lines.join('\n'), 'utf8')
    await file.sync()
    await file.close()
    file = undefined
  } catch (error) {
    const cleanupErrors = []
    if (file) {
      try {
        await file.close()
      } catch (closeError) {
        cleanupErrors.push(closeError)
      }
    }
    if (created) {
      try {
        await removeCredentialFile(filePath)
      } catch (cleanupError) {
        cleanupErrors.push(cleanupError)
      }
    }
    if (cleanupErrors.length > 0) {
      throw new AggregateError(
        [error, ...cleanupErrors],
        'Credential handoff failed and cleanup was incomplete.',
      )
    }
    throw error
  }
}

async function seed({ accounts, patient: patientInput }) {
  let handoffCreated = false
  let committed = false
  let outcome

  try {
    outcome = await db.transaction(async (transaction) => {
      const existingAccounts = await transaction.orm.public.Account.all()
      const accountsByTarget = matchTargetAccounts(existingAccounts, accounts)
      const missingIndexes = getMissingTargetAccountIndexes(accountsByTarget)
      const missingAccounts = accounts.filter((_, index) => missingIndexes.includes(index))
      const matchingPatients = await findPotentialPatientDuplicates(transaction, patientInput)

      for (let index = 0; index < accounts.length; index += 1) {
        if (accountsByTarget[index]) {
          await verifyExistingAccount(
            transaction,
            accountsByTarget[index],
            accounts[index],
            patientInput,
            matchingPatients,
          )
        }
      }

      if (accountsByTarget[0]) {
        assertSeedConflict(
          matchingPatients.length !== 1 ||
            matchingPatients[0].patientId !== accountsByTarget[0].patientId,
          'The configured development Patient is duplicated or linked to another account.',
        )
      } else {
        assertSeedConflict(
          matchingPatients.length !== 0,
          'A matching Patient already exists; review it before creating dev.patient.',
        )
      }

      if (missingAccounts.length === 0) {
        return 'verified'
      }

      const credentials = await createCredentials(missingAccounts)
      await writeCredentialHandoff(credentials)
      handoffCreated = true

      let patientId = accountsByTarget[0]?.patientId ?? null
      if (!accountsByTarget[0]) {
        const createdPatient = await transaction.orm.public.Patient.create({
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
          patientId: createdPatient.patientId,
          category: 'STUDENT',
        })
        await transaction.orm.public.PatientCategoryHistory.create({
          patientId: createdPatient.patientId,
          assignmentId: assignment.assignmentId,
          category: 'STUDENT',
          action: 'ACTIVATED',
        })
        patientId = createdPatient.patientId
      }

      for (const account of credentials) {
        const createdAccount = await transaction.orm.public.Account.create({
          loginIdentifier: account.loginIdentifier,
          displayName: account.displayName,
          enabled: true,
          developmentAccount: true,
          patientId: account.role === 'PATIENT' ? patientId : null,
        })
        await transaction.orm.public.PasswordCredential.create({
          accountId: createdAccount.accountId,
          passwordHash: account.passwordHash,
          algorithm: 'argon2id',
        })
        await transaction.orm.public.AccountRole.create({
          accountId: createdAccount.accountId,
          role: account.role,
        })
      }
      return 'created'
    })
    committed = true
  } catch (error) {
    if (handoffCreated && !committed) {
      try {
        await removeCredentialFile(credentialFilePath)
      } catch (cleanupError) {
        throw new AggregateError(
          [error, cleanupError],
          'Database seeding failed and the credential handoff could not be removed.',
        )
      }
    }
    throw error
  }

  if (outcome === 'verified') {
    console.info('All requested development accounts already match; no records were changed.')
  } else {
    console.info(`Development accounts seeded. Credentials are stored in ${credentialFilePath}.`)
  }
}

async function main(argumentsList = process.argv.slice(2)) {
  let exitCode = 0
  try {
    const config = getAuthConfig()
    if (config.isProduction || !config.demoModeEnabled) {
      throw seedError(
        'SEED_CONFIGURATION_INVALID',
        'Development seeding is permitted only when demo authentication is enabled locally.',
      )
    }
    const settings = readSeedSettings()

    if (argumentsList.length === 1 && argumentsList[0] === '--validate') {
      console.info('Development seed configuration is valid; no database access was performed.')
    } else if (argumentsList.length !== 0) {
      throw seedError('SEED_CONFIGURATION_INVALID', 'Only the --validate option is supported.')
    } else {
      await seed(settings)
    }
  } catch (error) {
    if (error.code === 'SEED_CONFIGURATION_INVALID' || error.code === 'SEED_STATE_CONFLICT') {
      console.error(error.message)
    } else {
      console.error('Development seed failed.', {
        name: error.name,
        code: error.code || 'SEED_FAILED',
      })
    }
    exitCode = 1
  } finally {
    try {
      await db.close()
    } catch (error) {
      console.error('Development seed database cleanup failed.', {
        name: error.name,
        code: error.code || 'SEED_CLEANUP_FAILED',
      })
      exitCode = 1
    }
  }
  process.exitCode = exitCode
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await main()
}
