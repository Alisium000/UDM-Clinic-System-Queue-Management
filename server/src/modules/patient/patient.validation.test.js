import { describe, expect, it } from 'vitest'
import {
  normalizeUniversityIdentifier,
  validatePatientInput,
  validatePatientId,
} from './patient.validation.js'

const validPatient = {
  firstName: 'Alex',
  lastName: 'Student',
  dateOfBirth: '2004-02-29',
  sex: 'FEMALE',
  mobileNumber: '+630000000000',
  category: 'STUDENT',
}

describe('Patient input validation', () => {
  it('accepts the approved Patient categories and normalizes an optional identity', () => {
    const result = validatePatientInput({
      ...validPatient,
      universityIdentity: { category: 'STUDENT', identifier: '  2026-0001 ' },
    })

    expect(result.patient.category).toBe('STUDENT')
    expect(result.identity).toEqual({
      identityCategory: 'STUDENT',
      universityIdentifier: '2026-0001',
    })
    expect(normalizeUniversityIdentifier(result.identity.universityIdentifier)).toBe('2026-0001')
  })

  it('rejects invalid calendar dates and unapproved sex values', () => {
    expect(() =>
      validatePatientInput({ ...validPatient, dateOfBirth: '2003-02-29' }),
    ).toThrow('Enter a valid date of birth.')
    expect(() => validatePatientInput({ ...validPatient, sex: 'UNSPECIFIED' })).toThrow(
      'Select MALE or FEMALE.',
    )
  })

  it('rejects an identity category that does not match the Patient category', () => {
    expect(() =>
      validatePatientInput({
        ...validPatient,
        universityIdentity: { category: 'FACULTY', identifier: 'X-100' },
      }),
    ).toThrow('The university identity category must match the Patient category.')
  })

  it('rejects malformed Patient UUIDs', () => {
    expect(() => validatePatientId('not-a-uuid')).toThrow('The Patient identifier is invalid.')
  })
})
