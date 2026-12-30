import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { afterEach, describe, expect, it } from 'vitest'
import {
  getMissingTargetAccountIndexes,
  matchTargetAccounts,
  isPotentialPatientDuplicate,
  readSeedSettings,
  writeCredentialHandoff,
} from './seed-development.js'

const validSeedEnvironment = {
  DEMO_PATIENT_FIRST_NAME: 'Sample',
  DEMO_PATIENT_LAST_NAME: 'Patient',
  DEMO_PATIENT_DATE_OF_BIRTH: '1999-01-01',
  DEMO_PATIENT_SEX: 'FEMALE',
  DEMO_PATIENT_MOBILE: '',
}

let temporaryDirectory

afterEach(async () => {
  if (temporaryDirectory) {
    await rm(temporaryDirectory, { recursive: true, force: true })
    temporaryDirectory = undefined
  }
})

describe('development account seed safeguards', () => {
  it('requires a developer-supplied mobile number before validating Patient data', () => {
    expect(() => readSeedSettings(validSeedEnvironment)).toThrow(
      'DEMO_PATIENT_MOBILE is required before seeding.',
    )
  })

  it('uses only the three approved development identifiers and roles', () => {
    const settings = readSeedSettings({
      ...validSeedEnvironment,
      DEMO_PATIENT_MOBILE: 'reserved-development-number',
    })

    expect(settings.accounts.map(({ loginIdentifier, role }) => [loginIdentifier, role])).toEqual([
      ['dev.patient', 'PATIENT'],
      ['dev.personnel', 'CLINIC_PERSONNEL'],
      ['dev.admin', 'CLINIC_ADMINISTRATOR'],
    ])
    expect(settings.patient.category).toBe('STUDENT')
  })

  it('identifies only missing accounts so existing accounts remain untouched', () => {
    expect(getMissingTargetAccountIndexes([null, null, null])).toEqual([0, 1, 2])
    expect(getMissingTargetAccountIndexes([{}, null, {}])).toEqual([1])
    expect(getMissingTargetAccountIndexes([{}, {}, {}])).toEqual([])
  })

  it('rejects multiple existing identifiers that normalize to the same target', () => {
    expect(() =>
      matchTargetAccounts(
        [{ loginIdentifier: 'dev.patient' }, { loginIdentifier: 'DEV.PATIENT' }],
        [{ loginIdentifier: 'dev.patient' }],
      ),
    ).toThrow('Multiple existing accounts match a requested development login identifier.')
  })

  it('detects matching Patient names and birth dates despite case or Unicode normalization', () => {
    expect(
      isPotentialPatientDuplicate(
        { firstName: '  sample', lastName: 'PATIENT ', dateOfBirth: '1999-01-01' },
        { firstName: 'Sample', lastName: 'Patient', dateOfBirth: '1999-01-01' },
      ),
    ).toBe(true)
  })

  it('does not overwrite an existing credential handoff file', async () => {
    temporaryDirectory = await mkdtemp(path.join(os.tmpdir(), 'udm-seed-'))
    const filePath = path.join(temporaryDirectory, 'credentials.txt')
    await writeFile(filePath, 'existing handoff', 'utf8')

    await expect(
      writeCredentialHandoff(
        [{ loginIdentifier: 'dev.patient', password: 'generated-test-password' }],
        filePath,
      ),
    ).rejects.toMatchObject({ code: 'EEXIST' })
    await expect(readFile(filePath, 'utf8')).resolves.toBe('existing handoff')
  })
})
