import { useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { AppShell } from '../layouts/AppShell.jsx'
import { navigationByRole, roleLabels } from '../config/navigation.js'
import { Button } from '../components/ui/Button.jsx'
import { Alert } from '../components/ui/Alert.jsx'
import { EmptyState } from '../components/ui/EmptyState.jsx'
import { FormField } from '../components/ui/FormField.jsx'
import { Dialog } from '../components/ui/Dialog.jsx'
import { StatusIndicator } from '../components/ui/StatusIndicator.jsx'
import { PatientOverview } from '../features/patient/PatientOverview.jsx'
import {
  AppointmentBooking,
  AppointmentDetails,
  CheckInPage,
  PatientAppointments,
  ReschedulePage,
} from '../features/patient/PatientAppointments.jsx'
import { PatientQueue, QueueJoin } from '../features/patient/PatientQueue.jsx'
import { PatientHistory, VisitDetails } from '../features/patient/PatientHistory.jsx'
import { PatientNotifications } from '../features/patient/PatientNotifications.jsx'
import { PatientSettings } from '../features/patient/PatientSettings.jsx'

const roleRoutes = {
  patient: 'Overview',
  personnel: 'Overview',
  admin: 'Overview',
  'super-admin': 'Overview',
}

function ComponentPreview() {
  const [dialogOpen, setDialogOpen] = useState(false)

  return (
    <div className="component-preview">
      <section className="preview-section">
        <div className="section-header">
          <div>
            <p className="section-header__label">Component examples</p>
            <h2>Operational primitives</h2>
          </div>
        </div>
        <div className="component-grid">
          <div className="component-card">
            <h3>Actions</h3>
            <div className="action-group">
              <Button>Primary action</Button>
              <Button variant="secondary">Secondary action</Button>
              <Button variant="quiet">Quiet action</Button>
            </div>
            <Button loading disabled>
              Loading
            </Button>
          </div>
          <div className="component-card">
            <h3>Form controls</h3>
            <FormField
              label="Reference"
              htmlFor="reference"
              description="Use an approved sample reference."
            >
              <input id="reference" name="reference" placeholder="Ex. APPT-0001…" />
            </FormField>
            <FormField label="State" htmlFor="state">
              <select id="state" name="state" defaultValue="">
                <option value="" disabled>
                  Select state…
                </option>
                <option>Waiting</option>
                <option>In consultation</option>
              </select>
            </FormField>
          </div>
          <div className="component-card">
            <h3>Feedback</h3>
            <Alert tone="information" title="Preview information">
              This screen contains fictional foundation data only.
            </Alert>
            <Alert tone="success" title="Preview complete">
              The example state is ready to review.
            </Alert>
            <Alert tone="warning" title="Preview attention">
              Confirm the sample details before continuing.
            </Alert>
            <Alert tone="critical" title="Example validation">
              Add the required field before continuing.
            </Alert>
          </div>
        </div>
      </section>

      <section className="preview-section">
        <div className="section-header">
          <div>
            <p className="section-header__label">Data presentation</p>
            <h2>Example queue table</h2>
          </div>
          <Button variant="secondary" onClick={() => setDialogOpen(true)}>
            Open dialog
          </Button>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">Queue</th>
                <th scope="col">Reference</th>
                <th scope="col">Status</th>
                <th scope="col">Wait</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="numeric">A-001</td>
                <td>Fictional patient</td>
                <td>
                  <StatusIndicator tone="waiting">Waiting</StatusIndicator>
                </td>
                <td className="numeric">08 min</td>
              </tr>
              <tr>
                <td className="numeric">A-002</td>
                <td>Fictional patient</td>
                <td>
                  <StatusIndicator tone="information">In consultation</StatusIndicator>
                </td>
                <td className="numeric">12 min</td>
              </tr>
              <tr>
                <td className="numeric">A-003</td>
                <td>Fictional patient</td>
                <td>
                  <StatusIndicator tone="success">Completed</StatusIndicator>
                </td>
                <td className="numeric">14 min</td>
              </tr>
            </tbody>
          </table>
        </div>
        <EmptyState
          title="No additional records"
          description="This demonstrates the approved empty state."
        />
      </section>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} title="Example confirmation">
        <p>This preview dialog demonstrates native focus containment and Escape-key dismissal.</p>
        <div className="dialog__actions">
          <Button variant="secondary" onClick={() => setDialogOpen(false)}>
            Cancel
          </Button>
          <Button onClick={() => setDialogOpen(false)}>Confirm preview</Button>
        </div>
      </Dialog>
    </div>
  )
}

export function ApplicationPreview() {
  const { role = 'patient' } = useParams()
  const location = useLocation()
  const roleKey = role === 'super-admin' ? 'superAdmin' : role
  const groups = navigationByRole[roleKey] || navigationByRole.patient
  const roleLabel = roleLabels[roleKey] || roleLabels.patient
  const navLabel = roleRoutes[role] || 'Overview'

  if (role === 'patient') {
    const path = location.pathname
    let title = 'Overview'
    let description = ''
    let actions
    let content = <PatientOverview name="Alex" />

    if (path.endsWith('/appointments/book')) {
      title = 'Book an appointment'
      description = 'Fictional availability only. No booking will be submitted.'
      content = <AppointmentBooking />
    } else if (path.includes('/appointments/') && path.endsWith('/reschedule')) {
      title = 'Reschedule appointment'
      description = 'Choose a fictional replacement arrival window.'
      content = <ReschedulePage />
    } else if (path.includes('/appointments/') && path.endsWith('/check-in')) {
      title = 'QR check-in'
      description = 'Preview-only placeholder. No real check-in token is generated.'
      content = <CheckInPage />
    } else if (path.includes('/appointments/') && path !== '/app-preview/patient/appointments') {
      title = 'General consultation'
      description = 'Appointment details and preview actions.'
      content = <AppointmentDetails />
    } else if (path.endsWith('/appointments')) {
      title = 'Appointments'
      description = 'Review upcoming and previous appointment previews.'
      actions = <Link className="button" to="/app-preview/patient/appointments/book">Book an appointment</Link>
      content = <PatientAppointments />
    } else if (path.endsWith('/queue/join')) {
      title = 'Join the queue'
      description = 'Virtual joining does not replace physical arrival verification.'
      content = <QueueJoin />
    } else if (path.endsWith('/queue')) {
      title = 'My queue'
      description = 'Preview queue state and check-in guidance.'
      actions = <Link className="button" to="/app-preview/patient/queue/join">Join a virtual walk-in</Link>
      content = <PatientQueue />
    } else if (path.includes('/history/')) {
      title = 'Visit details'
      description = 'Administrative visit-record preview.'
      content = <VisitDetails />
    } else if (path.endsWith('/history')) {
      title = 'Visit history'
      description = 'Review fictional completed or cancelled visits.'
      content = <PatientHistory />
    } else if (path.endsWith('/notifications')) {
      title = 'Notifications'
      description = 'Fictional appointment, queue and clinic updates.'
      content = <PatientNotifications />
    } else if (path.endsWith('/settings')) {
      title = 'Account and settings'
      description = 'Preview account information and preferences.'
      content = <PatientSettings />
    } else if (path !== '/app-preview/patient') {
      title = 'Page not found'
      content = (
        <div className="patient-page">
          <h1>Page not found</h1>
          <p>This preview route is not available.</p>
          <Link className="button" to="/app-preview/patient">Return to overview</Link>
        </div>
      )
    }

    return (
      <AppShell
        roleLabel="Patient portal"
        groups={groups}
        accountName="Alex Dimas"
        accountRole="Student"
        breadcrumbs={[
          { label: 'Patient portal', to: '/app-preview/patient' },
          { label: title },
        ]}
        title={title === 'Overview' ? undefined : title}
        description={description || undefined}
        actions={actions}
      >
        {content}
      </AppShell>
    )
  }

  return (
    <AppShell
      roleLabel={roleLabel}
      groups={groups}
      breadcrumbs={[
        { label: 'Application preview', to: '/app-preview/patient' },
        { label: navLabel },
      ]}
      title="Application foundation"
      description="Reusable layout, navigation and component preview using fictional data."
      actions={<Button variant="secondary">Preview action</Button>}
    >
      <div className="preview-role-switcher" aria-label="Development preview role selection">
        <strong>Preview role</strong>
        <div>
          {Object.entries(roleLabels).map(([key, label]) => (
            <Link
              key={key}
              to={`/app-preview/${key === 'superAdmin' ? 'super-admin' : key}`}
              aria-current={key === roleKey ? 'page' : undefined}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
      <ComponentPreview />
    </AppShell>
  )
}
