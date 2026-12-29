import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { CalendarDays, ChevronRight, Pencil } from 'lucide-react'
import { Button } from '../../components/ui/Button.jsx'
import { Dialog } from '../../components/ui/Dialog.jsx'

const appointments = [
  { reference: 'STU-2041', name: 'Fictional Student A', category: 'UDM student', serviceType: 'Medical', service: 'Physician consultation', date: '2026-01-28', time: '9:00 AM', status: 'Checked in' },
  { reference: 'STU-2042', name: 'Fictional Student B', category: 'UDM student', serviceType: 'Medical', service: 'Annual physical examination', date: '2026-01-28', time: '9:30 AM', status: 'Waiting' },
  { reference: 'STU-2043', name: 'Fictional Student C', category: 'UDM student', serviceType: 'Dental', service: 'Dental consultation', date: '2026-01-28', time: '10:00 AM', status: 'Scheduled' },
  { reference: 'STU-2044', name: 'Fictional Student D', category: 'UDM student', serviceType: 'Dental', service: 'Oral prophylaxis / cleaning', date: '2026-01-28', time: '10:30 AM', status: 'Scheduled' },
]

export function PersonnelAppointments() {
  const location = useLocation()
  const reference = location.pathname.split('/').pop()
  const detail = reference !== 'appointments' ? appointments.find((item) => item.reference === reference) : null
  const [filter, setFilter] = useState('All')
  const [serviceType, setServiceType] = useState('Medical')
  const [query, setQuery] = useState('')
  const [date, setDate] = useState('')
  const [actionOpen, setActionOpen] = useState(false)

  if (detail) {
    return (
      <div className="personnel-page">
        <Link className="personnel-back-link" to="/app-preview/personnel/appointments">← All appointments</Link>
        <div className="personnel-detail-header">
          <div><p>Appointment reference</p><h2>{detail.reference}</h2></div>
          <span className="personnel-status personnel-status--scheduled">{detail.status}</span>
        </div>
        <div className="personnel-detail-grid">
          <section className="personnel-panel"><h2>Patient and visit</h2><dl className="personnel-detail-list"><div><dt>Patient</dt><dd>{detail.name}</dd></div><div><dt>Category</dt><dd>{detail.category}</dd></div><div><dt>Service</dt><dd>{detail.service}</dd></div><div><dt>Appointment time</dt><dd>{detail.time}</dd></div><div><dt>Reference</dt><dd>{detail.reference}</dd></div></dl></section>
          <section className="personnel-panel"><h2>Available preview actions</h2><div className="personnel-action-stack"><Button onClick={() => setActionOpen(true)}>Check in preview</Button><Button variant="secondary" onClick={() => setActionOpen(true)}><Pencil size={16} /> Reschedule preview</Button></div></section>
        </div>
        <Dialog open={actionOpen} onClose={() => setActionOpen(false)} title="Fictional appointment action">
          <p>This preview does not change a real appointment or queue record.</p>
          <div className="dialog__actions"><Button variant="secondary" onClick={() => setActionOpen(false)}>Close</Button></div>
        </Dialog>
      </div>
    )
  }

  const visible = appointments.filter((item) =>
    item.serviceType === serviceType &&
    (filter === 'All' || item.status === filter) &&
    (!date || item.date === date) &&
    `${item.reference} ${item.name} ${item.service}`.toLowerCase().includes(query.toLowerCase()),
  )
  return (
    <div className="personnel-page">
      <div className="personnel-service-tabs" role="tablist" aria-label="Appointment clinic service">
        {['Medical', 'Dental'].map((item) => (
          <button type="button" role="tab" aria-selected={serviceType === item} className={serviceType === item ? 'is-active' : ''} onClick={() => setServiceType(item)} key={item}>{item} services</button>
        ))}
      </div>
      <div className="personnel-toolbar">
        <label className="personnel-search"><span className="sr-only">Search appointments</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search student or reference" /></label>
        <label className="personnel-date-filter"><CalendarDays size={17} /><span className="sr-only">Appointment date</span><input type="date" value={date} onChange={(event) => setDate(event.target.value)} /></label>
      </div>
      <div className="personnel-filter-tabs" aria-label="Appointment status filter">
        {['All', 'Checked in', 'Waiting', 'Scheduled'].map((item) => (
          <button type="button" key={item} className={filter === item ? 'is-active' : ''} onClick={() => setFilter(item)}>{item}</button>
        ))}
      </div>
      <div className="personnel-table" role="table" aria-label="Today's appointments">
        {visible.length ? visible.map((item) => (
          <Link className="personnel-appointment-row" role="row" to={`/app-preview/personnel/appointments/${item.reference}`} key={item.reference}>
            <span className="personnel-appointment-date"><CalendarDays size={18} /><b>{item.time}</b></span>
            <span><strong>{item.name}</strong><small>{item.service}</small></span>
            <span className="personnel-reference">{item.reference}</span>
            <span className={`personnel-status personnel-status--${item.status.toLowerCase().replace(' ', '-')}`}>{item.status}</span>
            <ChevronRight size={18} />
          </Link>
        )) : <div className="personnel-empty-record">No matching fictional appointments for this service.</div>}
      </div>
    </div>
  )
}
