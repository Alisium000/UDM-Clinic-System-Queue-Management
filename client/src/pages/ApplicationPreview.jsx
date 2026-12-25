import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AppShell } from '../layouts/AppShell.jsx'
import { navigationByRole, roleLabels } from '../config/navigation.js'
import { Button } from '../components/ui/Button.jsx'
import { Alert } from '../components/ui/Alert.jsx'
import { EmptyState } from '../components/ui/EmptyState.jsx'
import { FormField } from '../components/ui/FormField.jsx'
import { Dialog } from '../components/ui/Dialog.jsx'
import { StatusIndicator } from '../components/ui/StatusIndicator.jsx'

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
  const roleKey = role === 'super-admin' ? 'superAdmin' : role
  const groups = navigationByRole[roleKey] || navigationByRole.patient
  const roleLabel = roleLabels[roleKey] || roleLabels.patient
  const navLabel = roleRoutes[role] || 'Overview'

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
