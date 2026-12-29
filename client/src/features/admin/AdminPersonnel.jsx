import { useState } from 'react'
import { Pencil, ShieldCheck, UserRoundPlus } from 'lucide-react'
import { Button } from '../../components/ui/Button.jsx'
import { Dialog } from '../../components/ui/Dialog.jsx'
import { FormField } from '../../components/ui/FormField.jsx'
import { personnel as initialPersonnel } from './fixtures.js'

const initialTemplates = {
  'Clinical Standard': ['Dashboard access', 'Appointment access', 'Queue management', 'Visit records'],
  Operations: ['Dashboard access', 'Appointment access', 'Queue management', 'Patient registration'],
  'Front Desk': ['Dashboard access', 'Appointment access', 'Patient registration'],
}

export function AdminPersonnel() {
  const [records, setRecords] = useState(initialPersonnel)
  const [query, setQuery] = useState('')
  const [position, setPosition] = useState('All')
  const [status, setStatus] = useState('All')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [detail, setDetail] = useState(null)
  const [permissionsOpen, setPermissionsOpen] = useState(false)
  const [selectedTemplate, setSelectedTemplate] = useState('Clinical Standard')
  const [templates, setTemplates] = useState(initialTemplates)
  const [customTemplateName, setCustomTemplateName] = useState('')
  const [customPermissions, setCustomPermissions] = useState([])
  const [form, setForm] = useState({ name: '', position: 'Physician', services: '', status: 'Active' })
  const [error, setError] = useState('')

  const visible = records.filter((item) =>
    (position === 'All' || item.position === position) &&
    (status === 'All' || item.status === status) &&
    `${item.name} ${item.id} ${item.services}`.toLowerCase().includes(query.toLowerCase()),
  )

  function openAdd() {
    setForm({ name: '', position: 'Physician', services: '', status: 'Active' })
    setError('')
    setDialogOpen(true)
  }

  function addPersonnel(event) {
    event.preventDefault()
    if (!form.name.trim() || !form.services.trim()) {
      setError('Name and assigned service responsibilities are required.')
      return
    }
    setRecords((current) => [
      ...current,
      {
        id: `EMP-${String(current.length + 1).padStart(3, '0')}`,
        name: form.name.trim(),
        position: form.position,
        services: form.services.trim(),
        status: form.status,
        template: 'Front Desk',
      },
    ])
    setDialogOpen(false)
  }

  function toggleStatus(record) {
    setRecords((current) => current.map((item) =>
      item.id === record.id ? { ...item, status: item.status === 'Active' ? 'Inactive' : 'Active' } : item,
    ))
  }

  return (
    <div className="admin-page">
      <div className="admin-toolbar">
        <label className="admin-search">
          <span className="sr-only">Search personnel</span>
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search name, employee ID or service" />
        </label>
        <label>
          <span className="sr-only">Filter by position</span>
          <select value={position} onChange={(event) => setPosition(event.target.value)}>
            {['All', 'Physician', 'Dentist', 'Nurse', 'Clinic Assistant'].map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label>
          <span className="sr-only">Filter by account status</span>
          <select value={status} onChange={(event) => setStatus(event.target.value)}>
            {['All', 'Active', 'Inactive'].map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <Button onClick={openAdd}><UserRoundPlus size={17} /> Add personnel</Button>
      </div>

      <div className="admin-directory-layout">
        <section className="admin-panel admin-personnel-directory" aria-labelledby="personnel-directory-heading">
          <header className="admin-panel__header">
            <div><p>Personnel directory</p><h2 id="personnel-directory-heading">{visible.length} records</h2></div>
          </header>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Personnel</th><th>Position</th><th>Assigned services</th><th>Status</th><th>Permission template</th><th><span className="sr-only">Actions</span></th></tr></thead>
              <tbody>
                {visible.map((item) => (
                  <tr key={item.id}>
                    <td><strong>{item.name}</strong><small>{item.id}</small></td>
                    <td>{item.position}</td>
                    <td>{item.services}</td>
                    <td><span className={`admin-status admin-status--${item.status === 'Active' ? 'success' : 'muted'}`}>{item.status}</span></td>
                    <td>{item.template}</td>
                    <td>
                      <div className="table-actions">
                        <button type="button" className="icon-button" aria-label={`View ${item.name}`} onClick={() => setDetail(item)}><Pencil size={16} /></button>
                        <button type="button" className="icon-button" aria-label={`Manage permissions for ${item.name}`} onClick={() => { setSelectedTemplate(item.template); setPermissionsOpen(true) }}><ShieldCheck size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {!visible.length ? <p className="admin-empty">No personnel match the selected preview filters.</p> : null}
        </section>

        <aside className="admin-panel admin-template-panel">
          <header className="admin-panel__header"><div><p>Permission preview</p><h2>Templates</h2></div></header>
          {Object.entries(templates).map(([name, permissions]) => (
            <button type="button" className={selectedTemplate === name ? 'admin-template is-active' : 'admin-template'} key={name} onClick={() => { setSelectedTemplate(name); setPermissionsOpen(true) }}>
              <span><strong>{name}</strong><small>{permissions.length} permissions</small></span>
              <ShieldCheck size={18} />
            </button>
          ))}
          <Button variant="secondary" onClick={() => { setCustomTemplateName(''); setCustomPermissions([]); setSelectedTemplate(''); setPermissionsOpen(true) }}>Create custom template</Button>
        </aside>
      </div>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} title="Add fictional personnel">
        <form onSubmit={addPersonnel}>
          <div className="admin-form-grid">
            <FormField label="Full name" htmlFor="personnel-name" error={error && !form.name.trim() ? 'Required' : undefined}>
              <input id="personnel-name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
            </FormField>
            <FormField label="Position" htmlFor="personnel-position">
              <select id="personnel-position" value={form.position} onChange={(event) => setForm({ ...form, position: event.target.value })}>
                {['Physician', 'Dentist', 'Nurse', 'Clinic Assistant'].map((item) => <option key={item}>{item}</option>)}
              </select>
            </FormField>
            <FormField label="Assigned services" htmlFor="personnel-services">
              <input id="personnel-services" value={form.services} onChange={(event) => setForm({ ...form, services: event.target.value })} />
            </FormField>
            <FormField label="Account status" htmlFor="personnel-status">
              <select id="personnel-status" value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}>
                <option>Active</option><option>Inactive</option>
              </select>
            </FormField>
          </div>
          {error ? <p className="admin-inline-error" role="alert">{error}</p> : null}
          <div className="dialog__actions"><Button variant="secondary" type="button" onClick={() => setDialogOpen(false)}>Cancel</Button><Button type="submit">Add to preview</Button></div>
        </form>
      </Dialog>

      <Dialog open={Boolean(detail)} onClose={() => setDetail(null)} title={detail ? detail.name : 'Personnel details'}>
        {detail ? (
          <>
            <dl className="admin-detail-list">
              <div><dt>Employee ID</dt><dd>{detail.id}</dd></div>
              <div><dt>Position</dt><dd>{detail.position}</dd></div>
              <div><dt>Assigned services</dt><dd>{detail.services}</dd></div>
              <div><dt>Permission template</dt><dd>{detail.template}</dd></div>
              <div><dt>Account status</dt><dd>{detail.status}</dd></div>
            </dl>
            <div className="dialog__actions"><Button variant="secondary" onClick={() => setDetail(null)}>Close</Button><Button onClick={() => { toggleStatus(detail); setDetail(null) }}>{detail.status === 'Active' ? 'Deactivate preview account' : 'Activate preview account'}</Button></div>
          </>
        ) : null}
      </Dialog>

      <Dialog open={permissionsOpen} onClose={() => setPermissionsOpen(false)} title="Permission template preview">
        {selectedTemplate ? (
          <FormField label="Permission template" htmlFor="template">
            <select id="template" value={selectedTemplate} onChange={(event) => setSelectedTemplate(event.target.value)}>
              {Object.keys(templates).map((name) => <option key={name}>{name}</option>)}
            </select>
          </FormField>
        ) : (
          <FormField label="Custom template name" htmlFor="custom-template-name">
            <input id="custom-template-name" value={customTemplateName} onChange={(event) => setCustomTemplateName(event.target.value)} placeholder="Example: Dental Front Desk" />
          </FormField>
        )}
        <div className="admin-permissions">
          {['Dashboard access', 'Appointment access', 'Queue management', 'Patient registration', 'Visit records', 'Medical requirement verification', 'Service operations'].map((permission) => {
            const checked = selectedTemplate ? templates[selectedTemplate].includes(permission) : customPermissions.includes(permission)
            return (
              <label key={permission}>
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={(event) => {
                    if (selectedTemplate) {
                      setTemplates((current) => ({
                        ...current,
                        [selectedTemplate]: event.target.checked
                          ? [...current[selectedTemplate], permission]
                          : current[selectedTemplate].filter((item) => item !== permission),
                      }))
                    } else {
                      setCustomPermissions((current) =>
                        event.target.checked ? [...current, permission] : current.filter((item) => item !== permission),
                      )
                    }
                  }}
                />
                <span>{permission}</span>
              </label>
            )
          })}
        </div>
        <p className="admin-preview-note">Fictional permissions only; this preview does not enforce access.</p>
        <div className="dialog__actions">
          <Button variant="secondary" onClick={() => setPermissionsOpen(false)}>Close preview</Button>
          {selectedTemplate ? null : (
            <Button
              onClick={() => {
                if (customTemplateName.trim()) {
                  setTemplates((current) => ({ ...current, [customTemplateName.trim()]: customPermissions }))
                  setSelectedTemplate(customTemplateName.trim())
                  setCustomTemplateName('')
                }
              }}
              disabled={!customTemplateName.trim()}
            >
              Create template
            </Button>
          )}
        </div>
      </Dialog>
    </div>
  )
}
