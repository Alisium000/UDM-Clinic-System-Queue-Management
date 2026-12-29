import { useState } from 'react'
import { Pencil, Plus } from 'lucide-react'
import { Button } from '../../components/ui/Button.jsx'
import { Dialog } from '../../components/ui/Dialog.jsx'
import { FormField } from '../../components/ui/FormField.jsx'
import { adminServices as initialServices } from './fixtures.js'

export function AdminServices() {
  const [records, setRecords] = useState(initialServices)
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editRecord, setEditRecord] = useState(null)
  const [form, setForm] = useState({ name: '', category: 'Medical', duration: 20, capacity: 12, status: 'Active', personnel: '' })
  const [error, setError] = useState('')

  const visible = records.filter((item) =>
    (category === 'All' || item.category === category) &&
    `${item.name} ${item.personnel}`.toLowerCase().includes(query.toLowerCase()),
  )

  function openCreate() {
    setEditRecord(null)
    setForm({ name: '', category: 'Medical', duration: 20, capacity: 12, status: 'Active', personnel: '' })
    setError('')
    setDialogOpen(true)
  }

  function openEdit(item) {
    setEditRecord(item)
    setForm(item)
    setError('')
    setDialogOpen(true)
  }

  function save(event) {
    event.preventDefault()
    if (!form.name.trim() || !String(form.personnel).trim()) {
      setError('Service name and eligible personnel are required.')
      return
    }
    if (editRecord) {
      setRecords((current) => current.map((item) => item.name === editRecord.name ? { ...form, name: form.name.trim(), personnel: String(form.personnel).trim() } : item))
    } else {
      setRecords((current) => [...current, { ...form, name: form.name.trim(), personnel: String(form.personnel).trim() }])
    }
    setDialogOpen(false)
  }

  function toggleStatus(item) {
    setRecords((current) => current.map((record) => record.name === item.name ? { ...record, status: record.status === 'Active' ? 'Inactive' : 'Active' } : record))
  }

  return (
    <div className="admin-page">
      <div className="admin-toolbar">
        <label className="admin-search"><span className="sr-only">Search services</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search service or personnel" /></label>
        <div className="admin-tabs" role="tablist" aria-label="Service category">
          {['All', 'Medical', 'Dental'].map((item) => <button type="button" role="tab" aria-selected={category === item} className={category === item ? 'is-active' : ''} onClick={() => setCategory(item)} key={item}>{item}</button>)}
        </div>
        <Button onClick={openCreate}><Plus size={17} /> Add service</Button>
      </div>

      <div className="admin-service-grid">
        {visible.map((item) => (
          <article className="admin-service-card" key={item.name}>
            <header><span className={`admin-category admin-category--${item.category.toLowerCase()}`}>{item.category}</span><span className={`admin-status admin-status--${item.status === 'Active' ? 'success' : item.status === 'Limited' ? 'warning' : 'muted'}`}>{item.status}</span></header>
            <h2>{item.name}</h2>
            <dl>
              <div><dt>Duration</dt><dd>{item.duration} min</dd></div>
              <div><dt>Daily capacity</dt><dd>{item.capacity}</dd></div>
              <div><dt>Eligible personnel</dt><dd>{item.personnel}</dd></div>
            </dl>
            <div className="admin-service-actions">
              <Button variant="secondary" onClick={() => openEdit(item)}><Pencil size={16} /> Edit</Button>
              <Button variant="quiet" onClick={() => toggleStatus(item)}>{item.status === 'Active' ? 'Deactivate' : 'Activate'}</Button>
            </div>
          </article>
        ))}
      </div>

      {!visible.length ? <p className="admin-empty">No services match this preview filter.</p> : null}

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} title={editRecord ? 'Edit fictional service' : 'Add fictional service'}>
        <form onSubmit={save}>
          <div className="admin-form-grid">
            <FormField label="Service name" htmlFor="service-name"><input id="service-name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></FormField>
            <FormField label="Category" htmlFor="service-category"><select id="service-category" value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })}><option>Medical</option><option>Dental</option></select></FormField>
            <FormField label="Duration" htmlFor="service-duration"><select id="service-duration" value={form.duration} onChange={(event) => setForm({ ...form, duration: Number(event.target.value) })}><option value="10">10 minutes</option><option value="15">15 minutes</option><option value="20">20 minutes</option><option value="30">30 minutes</option><option value="45">45 minutes</option></select></FormField>
            <FormField label="Daily capacity" htmlFor="service-capacity"><input id="service-capacity" type="number" min="1" value={form.capacity} onChange={(event) => setForm({ ...form, capacity: Number(event.target.value) })} /></FormField>
            <FormField label="Eligible personnel" htmlFor="service-personnel"><input id="service-personnel" value={form.personnel} onChange={(event) => setForm({ ...form, personnel: event.target.value })} /></FormField>
            <FormField label="Availability" htmlFor="service-status"><select id="service-status" value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}><option>Active</option><option>Limited</option><option>Inactive</option></select></FormField>
          </div>
          {error ? <p className="admin-inline-error" role="alert">{error}</p> : null}
          <p className="admin-preview-note">Changes remain local to this preview session and correspond to existing Patient Portal service scope.</p>
          <div className="dialog__actions"><Button type="button" variant="secondary" onClick={() => setDialogOpen(false)}>Cancel</Button><Button type="submit">Save preview</Button></div>
        </form>
      </Dialog>
    </div>
  )
}
