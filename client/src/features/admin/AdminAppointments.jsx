import { useState } from 'react'
import { CalendarDays, ChevronRight, Settings } from 'lucide-react'
import { Button } from '../../components/ui/Button.jsx'
import { Dialog } from '../../components/ui/Dialog.jsx'
import { FormField } from '../../components/ui/FormField.jsx'
import { adminAppointments } from './fixtures.js'

export function AdminAppointments() {
  const [category, setCategory] = useState('Medical')
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('All')
  const [date, setDate] = useState('')
  const [selected, setSelected] = useState(null)
  const [scheduleOpen, setScheduleOpen] = useState(false)
  const [configSaved, setConfigSaved] = useState(false)

  const visible = adminAppointments.filter((item) =>
    item.serviceType === category &&
    (status === 'All' || item.status === status) &&
    (!date || item.date === date) &&
    `${item.reference} ${item.name} ${item.service}`.toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <div className="admin-page">
      <section className="admin-appointment-summary" aria-label="Appointment overview">
        {[['Total', 24], ['Pending', 6], ['Confirmed', 18], ['Completed', 12], ['Cancelled', 2]].map(([label, value]) => (
          <article key={label}><span>{label}</span><strong>{value}</strong></article>
        ))}
      </section>

      <div className="admin-toolbar">
        <div className="admin-tabs" role="tablist" aria-label="Appointment category">
          {['Medical', 'Dental'].map((item) => (
            <button type="button" role="tab" aria-selected={category === item} className={category === item ? 'is-active' : ''} onClick={() => setCategory(item)} key={item}>{item} appointments</button>
          ))}
        </div>
        <Button variant="secondary" onClick={() => setScheduleOpen(true)}><Settings size={17} /> Scheduling preview</Button>
      </div>

      <div className="admin-filter-row">
        <label className="admin-search"><span className="sr-only">Search appointments</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search patient or reference" /></label>
        <label><CalendarDays size={16} /><span className="sr-only">Filter date</span><input type="date" value={date} onChange={(event) => setDate(event.target.value)} /></label>
        <label><span className="sr-only">Filter status</span><select value={status} onChange={(event) => setStatus(event.target.value)}>{['All', 'Pending', 'Confirmed', 'Checked in', 'Waiting', 'Completed', 'Cancelled', 'Scheduled'].map((item) => <option key={item}>{item}</option>)}</select></label>
      </div>

      <section className="admin-panel" aria-label={`${category} appointment directory`}>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Reference</th><th>Patient</th><th>Service</th><th>Date</th><th>Time</th><th>Status</th><th><span className="sr-only">Actions</span></th></tr></thead>
            <tbody>
              {visible.map((item) => (
                <tr key={item.reference}>
                  <td className="numeric"><strong>{item.reference}</strong></td>
                  <td>{item.name}</td>
                  <td>{item.service}</td>
                  <td>{item.date}</td>
                  <td className="numeric">{item.time}</td>
                  <td><span className={`admin-status admin-status--${item.status === 'Cancelled' ? 'critical' : item.status === 'Completed' || item.status === 'Checked in' ? 'success' : 'information'}`}>{item.status}</span></td>
                  <td><button className="icon-button" type="button" aria-label={`View ${item.reference}`} onClick={() => setSelected(item)}><ChevronRight size={17} /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!visible.length ? <p className="admin-empty">No appointments match the selected preview filters.</p> : null}
      </section>

      <Dialog open={Boolean(selected)} onClose={() => setSelected(null)} title={selected ? `Appointment ${selected.reference}` : 'Appointment details'}>
        {selected ? (
          <>
            <dl className="admin-detail-list">
              <div><dt>Patient</dt><dd>{selected.name}</dd></div>
              <div><dt>Category</dt><dd>{selected.category}</dd></div>
              <div><dt>Service</dt><dd>{selected.service}</dd></div>
              <div><dt>Schedule</dt><dd>{selected.date} · {selected.time}</dd></div>
              <div><dt>Status</dt><dd>{selected.status}</dd></div>
            </dl>
            <FormField label="Administrative note" htmlFor="appointment-note">
              <textarea id="appointment-note" rows="3" defaultValue="Fictional administrative note only." />
            </FormField>
            <div className="dialog__actions"><Button variant="secondary" onClick={() => setSelected(null)}>Close</Button><Button onClick={() => setSelected(null)}>Apply preview note</Button></div>
          </>
        ) : null}
      </Dialog>

      <Dialog open={scheduleOpen} onClose={() => setScheduleOpen(false)} title="Scheduling preview configuration">
        <div className="admin-form-grid">
          <FormField label="Appointment duration" htmlFor="duration"><select id="duration" defaultValue="20"><option value="15">15 minutes</option><option value="20">20 minutes</option><option value="30">30 minutes</option></select></FormField>
          <FormField label="Daily capacity" htmlFor="capacity"><input id="capacity" type="number" min="1" defaultValue="24" /></FormField>
          <FormField label="Booking availability" htmlFor="availability"><select id="availability" defaultValue="Open"><option>Open</option><option>Limited</option><option>Closed</option></select></FormField>
          <FormField label="Unavailable date" htmlFor="unavailable"><input id="unavailable" type="date" /></FormField>
        </div>
        <p className="admin-preview-note">Sundays remain non-operating days. Fully booked dates remain unavailable in the patient preview.</p>
        {configSaved ? <p className="admin-inline-success" role="status">Preview scheduling settings updated for this session.</p> : null}
        <div className="dialog__actions"><Button variant="secondary" onClick={() => setScheduleOpen(false)}>Cancel</Button><Button onClick={() => setConfigSaved(true)}>Save preview settings</Button></div>
      </Dialog>
    </div>
  )
}
