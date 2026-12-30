import { describe, expect, it } from 'vitest'
import request from 'supertest'
import { createApp } from './app.js'

describe('GET /api/health', () => {
  it('returns a successful application status', async () => {
    const response = await request(createApp()).get('/api/health')

    expect(response.status).toBe(200)
    expect(response.body).toEqual({
      status: 'ok',
      message: 'UDM Clinic application server is running.',
    })
  })

  describe('authentication routes', () => {
    it('rejects sign-in requests without a trusted browser origin', async () => {
      const response = await request(createApp()).post('/api/auth/login').send({})

      expect(response.status).toBe(403)
      expect(response.body.error.code).toBe('ORIGIN_NOT_ALLOWED')
    })

    it('validates sign-in input before database access', async () => {
      const response = await request(createApp())
        .post('/api/auth/login')
        .set('Origin', 'http://localhost:5173')
        .send({ identifier: 'demo', password: 'not-a-real-password', role: 'UNKNOWN' })

      expect(response.status).toBe(400)
      expect(response.body.error.code).toBe('AUTH_INPUT_INVALID')
    })

    it('requires a session for Patient records', async () => {
      const response = await request(createApp()).get('/api/patients/me')

      expect(response.status).toBe(401)
      expect(response.body.error.code).toBe('AUTH_REQUIRED')
    })
  })
})
