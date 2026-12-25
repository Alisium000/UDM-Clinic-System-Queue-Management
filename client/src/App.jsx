import { lazy, Suspense, useEffect, useState } from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { ThemeControl } from './theme/ThemeControl.jsx'

const DesignPreview = import.meta.env.DEV
  ? lazy(() =>
      import('./pages/DesignPreview.jsx').then((module) => ({ default: module.DesignPreview })),
    )
  : null

const ApplicationPreview = import.meta.env.DEV
  ? lazy(() =>
      import('./pages/ApplicationPreview.jsx').then((module) => ({
        default: module.ApplicationPreview,
      })),
    )
  : null

const LoginPage = lazy(() =>
  import('./pages/account/LoginPage.jsx').then((module) => ({ default: module.LoginPage })),
)
const ActivationPage = lazy(() =>
  import('./pages/account/ActivationPage.jsx').then((module) => ({
    default: module.ActivationPage,
  })),
)
const RegistrationPage = lazy(() =>
  import('./pages/account/RegistrationPage.jsx').then((module) => ({
    default: module.RegistrationPage,
  })),
)
const RecoveryPage = lazy(() =>
  import('./pages/account/RecoveryPage.jsx').then((module) => ({
    default: module.RecoveryPage,
  })),
)
const AccountPreview = import.meta.env.DEV
  ? lazy(() =>
      import('./pages/account/AccountPreview.jsx').then((module) => ({
        default: module.AccountPreview,
      })),
    )
  : null

function FoundationApp() {
  const [health, setHealth] = useState({ status: 'loading', message: 'Checking server...' })

  useEffect(() => {
    const controller = new AbortController()

    fetch('/api/health', { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(`Health check failed (${response.status})`)
        }
        return response.json()
      })
      .then((data) => setHealth({ status: 'connected', message: data.message }))
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setHealth({ status: 'unavailable', message: error.message })
        }
      })

    return () => controller.abort()
  }, [])

  return (
    <main className="foundation-shell">
      <div className="foundation-toolbar">
        <ThemeControl />
      </div>
      <section aria-labelledby="project-title">
        <p className="foundation-label">UDM Clinic</p>
        <h1 id="project-title">Appointment and Queue Management System</h1>
        <p className="foundation-description">
          Project foundation in progress. This temporary screen verifies the local application
          connection.
        </p>
        <div className={`health-status health-status--${health.status}`} role="status">
          <span aria-hidden="true" className="health-indicator" />
          <span>{health.message}</span>
        </div>
        {import.meta.env.DEV ? (
          <>
            <Link className="foundation-preview-link" to="/design-preview">
              Open development design preview
            </Link>
            <Link className="foundation-preview-link" to="/app-preview/patient">
              Open application shell preview
            </Link>
            <Link className="foundation-preview-link" to="/login">
              Open account access
            </Link>
          </>
        ) : null}
      </section>
    </main>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<FoundationApp />} />
        <Route
          path="/login"
          element={
            <Suspense fallback={<main className="account-loading">Loading account access…</main>}>
              <LoginPage />
            </Suspense>
          }
        />
        <Route
          path="/activate"
          element={
            <Suspense fallback={<main className="account-loading">Loading account access…</main>}>
              <ActivationPage />
            </Suspense>
          }
        />
        <Route
          path="/register"
          element={
            <Suspense fallback={<main className="account-loading">Loading account access…</main>}>
              <RegistrationPage />
            </Suspense>
          }
        />
        <Route
          path="/recover"
          element={
            <Suspense fallback={<main className="account-loading">Loading account access…</main>}>
              <RecoveryPage />
            </Suspense>
          }
        />
        {import.meta.env.DEV ? (
          <Route
            path="/design-preview"
            element={
              <Suspense fallback={<main className="preview-loading">Loading preview...</main>}>
                <DesignPreview />
              </Suspense>
            }
          />
        ) : null}
        {import.meta.env.DEV ? (
          <Route
            path="/app-preview/:role/*"
            element={
              <Suspense fallback={<main className="preview-loading">Loading preview…</main>}>
                <ApplicationPreview />
              </Suspense>
            }
          />
        ) : null}
        {import.meta.env.DEV ? (
          <Route
            path="/account-preview/:view"
            element={
              <Suspense fallback={<main className="account-loading">Loading preview…</main>}>
                <AccountPreview />
              </Suspense>
            }
          />
        ) : null}
        <Route path="*" element={<FoundationApp />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
