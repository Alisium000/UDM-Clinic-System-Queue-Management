import express from 'express'
import { authRouter } from './modules/auth/auth.routes.js'
import { patientRouter } from './modules/patient/patient.routes.js'
import { HttpError } from './utils/http-error.js'

export function createApp() {
  const app = express()

  app.disable('x-powered-by')
  app.use(express.json({ limit: '100kb' }))

  app.get('/api/health', (_request, response) => {
    response.status(200).json({
      status: 'ok',
      message: 'UDM Clinic application server is running.',
    })
  })

  app.use('/api/auth', authRouter)
  app.use('/api/patients', patientRouter)

  app.use((_request, _response, next) => {
    next(new HttpError(404, 'NOT_FOUND', 'The requested endpoint was not found.'))
  })

  app.use((error, request, response, next) => {
    if (response.headersSent) return next(error)

    const handledError = error instanceof HttpError
    const status = Number.isInteger(error.status) && error.status >= 400 && error.status < 500
      ? error.status
      : 500
    const code = status === 500 ? 'INTERNAL_ERROR' : handledError ? error.code : 'REQUEST_INVALID'
    const message =
      status === 500
        ? 'The request could not be completed.'
        : handledError
          ? error.message
          : 'The request could not be processed.'

    if (status === 500) {
      console.error('Unhandled API error', {
        method: request.method,
        path: request.path,
        name: error.name,
      })
    }

    response.status(status).json({ error: { code, message } })
  })

  return app
}
