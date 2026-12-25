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
        <Route path="*" element={<FoundationApp />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
