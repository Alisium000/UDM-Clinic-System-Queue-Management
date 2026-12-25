import { useEffect, useState } from 'react'

function App() {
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
      </section>
    </main>
  )
}

export default App
