import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { Button } from '../../components/ui/Button.jsx'
import { Dialog } from '../../components/ui/Dialog.jsx'
import { FormField } from '../../components/ui/FormField.jsx'
import { requirementRecords as initialRecords } from './fixtures.js'

const statuses = ['Pending', 'Received', 'Under verification', 'Verified', 'Requires follow-up']

export function AdminRequirements() {
  const [records, setRecords] = useState(initialRecords)
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('All')
  const [selected, setSelected] = useState(null)
  const [newStatus, setNewStatus] = useState('')
  const [saved, setSaved] = useState(false)

  const visible = records.filter((item) =>
    (status === 'All' || item.status === status) &&
    `${item.name} ${item.studentNumber} ${item.academicYear}`.toLowerCase().includes(query.toLowerCase()),
  )

  function openDetail(item) {
    setSelected(item)
    setNewStatus(item.status)
    setSaved(false)
  }

  function saveStatus() {
    setRecords((current) => current.map((item) => item.id === selected.id ? { ...item, status: newStatus, updated: '2026-01-28' } : item))
    setSelected((item) => ({ ...item, status: newStatus, updated: '2026-01-28' }))
    setSaved(true)
  }

  return (
    <div className="admin-page">
      <section className="admin-requirement-overview" aria-label="Requirement status overview">
        {statuses.map((label) => {
          const count = label === 'Pending' ? 18 : label === 'Received' ? 42 : label === 'Under verification' ? 24 : label === 'Verified' ? 118 : 7
          return <article key={label}><span>{label}</span><strong>{count}</strong></article>
        })}
      </section>

      <div className="admin-filter-row">
        <label className="admin-search"><span className="sr-only">Search medical requirements</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search student or student number" /></label>
        <label><span className="sr-only">Verification status</span><select value={status} onChange={(event) => setStatus(event.target.value)}><option>All</option>{statuses.map((item) => <option key={item}>{item}</option>)}</select></label>
      </div>

      <section className="admin-panel" aria-label="Medical requirement directory">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Student</th><th>Student number</th><th>Academic year</th><th>Submission date</th><th>Status</th><th>Last updated</th><th><span className="sr-only">Actions</span></th></tr></thead>
            <tbody>
              {visible.map((item) => (
                <tr key={item.id}>
                  <td><strong>{item.name}</strong><small>{item.id}</small></td>
                  <td className="numeric">{item.studentNumber}</td>
                  <td>{item.academicYear}</td>
                  <td>{item.submitted}</td>
                  <td><span className={`admin-status admin-status--${item.status === 'Verified' ? 'success' : item.status === 'Requires follow-up' ? 'critical' : item.status === 'Received' ? 'information' : 'warning'}`}>{item.status}</span></td>
                  <td>{item.updated}</td>
                  <td><button type="button" className="icon-button" aria-label={`View ${item.name}`} onClick={() => openDetail(item)}><ChevronRight size={17} /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!visible.length ? <p className="admin-empty">No requirement records match the selected filters.</p> : null}
      </section>

      <Dialog open={Boolean(selected)} onClose={() => setSelected(null)} title={selected ? `${selected.name} · ${selected.id}` : 'Requirement detail'}>
        {selected ? (
          <>
            <dl className="admin-detail-list">
              <div><dt>Student number</dt><dd>{selected.studentNumber}</dd></div>
              <div><dt>Academic year</dt><dd>{selected.academicYear}</dd></div>
              <div><dt>Physical submission date</dt><dd>{selected.submitted}</dd></div>
              <div><dt>Current status</dt><dd>{selected.status}</dd></div>
              <div><dt>Submission history</dt><dd>Campus submission · 2026-2027 only</dd></div>
            </dl>
            <FormField label="Update verification status" htmlFor="requirement-status">
              <select id="requirement-status" value={newStatus} onChange={(event) => setNewStatus(event.target.value)}>{statuses.map((item) => <option key={item}>{item}</option>)}</select>
            </FormField>
            <FormField label="Administrative note" htmlFor="requirement-note"><textarea id="requirement-note" rows="3" defaultValue="Fictional preview note. No document upload or clinical record is included." /></FormField>
            {saved ? <p className="admin-inline-success" role="status">Preview status updated locally.</p> : null}
            <p className="admin-preview-note">Follow-up requires a physical campus visit and a new UDM-C queue number.</p>
            <div className="dialog__actions"><Button variant="secondary" onClick={() => setSelected(null)}>Close</Button><Button onClick={saveStatus}>Update preview status</Button></div>
          </>
        ) : null}
      </Dialog>
    </div>
  )
}
