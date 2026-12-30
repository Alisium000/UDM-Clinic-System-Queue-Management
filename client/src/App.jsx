import { lazy, Suspense, useEffect, useState } from 'react'
import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom'
import { ThemeControl } from './theme/ThemeControl.jsx'
import { EntryRoute, AuthenticatedPortal } from './pages/AuthenticatedPortal.jsx'
import { useAuth } from './services/use-auth.js'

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
const OnsiteRegistrationPreview = import.meta.env.DEV
  ? lazy(() =>
      import('./features/patient/OnsiteRegistrationPreview.jsx').then((module) => ({
        default: module.OnsiteRegistrationPreview,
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
          <section className="portal-preview-section" aria-labelledby="portal-previews-title">
            <div className="portal-preview-section__header">
              <div>
                <p>Development</p>
                <h2 id="portal-previews-title">Portal previews</h2>
              </div>
              <span className="portal-preview-section__indicator">Preview only</span>
            </div>
            <div className="portal-preview-grid">
              <Link className="portal-preview-card" to="/app-preview/patient">
                <span>
                  <strong>Patient portal</strong>
                  <small>Completed preview</small>
                </span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link className="portal-preview-card" to="/clinic-registration-preview">
                <span>
                  <strong>Shared clinic registration</strong>
                  <small>Fictional on-site queue preview</small>
                </span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link className="portal-preview-card" to="/app-preview/personnel">
                <span>
                  <strong>Clinic personnel portal</strong>
                  <small>Completed preview</small>
                </span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link className="portal-preview-card" to="/app-preview/admin">
                <span>
                  <strong>Clinic administrator portal</strong>
                  <small>Under development</small>
                </span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link className="portal-preview-card" to="/login">
                <span>
                  <strong>Account access</strong>
                  <small>Completed preview</small>
                </span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link className="portal-preview-card" to="/design-preview">
                <span>
                  <strong>Design foundation</strong>
                  <small>Completed preview</small>
                </span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </section>
        ) : null}
      </section>
    </main>
  )
}

function LoginRoute() {
  const { status, user } = useAuth()
  if (status === 'loading') return <main className="account-loading">Checking your session…</main>
  if (user) {
    const destination = {
      PATIENT: '/portal/patient',
      CLINIC_PERSONNEL: '/portal/personnel',
      CLINIC_ADMINISTRATOR: '/portal/admin',
    }[user.activeRole]
    return <Navigate to={destination} replace />
  }

  return (
    <Suspense fallback={<main className="account-loading">Loading account access…</main>}>
      <LoginPage />
    </Suspense>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<EntryRoute />} />
        <Route path="/login" element={<LoginRoute />} />
        <Route
          path="/portal/:role"
          element={
            <Suspense fallback={<main className="account-loading">Loading your portal…</main>}>
              <AuthenticatedPortal />
            </Suspense>
          }
        />
        {import.meta.env.DEV ? <Route path="/foundation-preview" element={<FoundationApp />} /> : null}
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
            path="/clinic-registration-preview"
            element={
              <Suspense fallback={<main className="preview-loading">Loading preview…</main>}>
                <OnsiteRegistrationPreview />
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
        <Route path="*" element={<EntryRoute />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
