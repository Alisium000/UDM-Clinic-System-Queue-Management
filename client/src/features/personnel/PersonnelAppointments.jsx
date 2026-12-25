import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { CalendarDays, ChevronRight, Pencil } from 'lucide-react'
import { Button } from '../../components/ui/Button.jsx'
import { Dialog } from '../../components/ui/Dialog.jsx'

const appointments = [
  { reference: 'AP-2041', name: 'Fictional Patient A', service: 'General consultation', time: '9:00 AM', status: 'Checked in' },
  { reference: 'AP-2042', name: 'Fictional Patient B', service: 'Medical certificate', time: '9:30 AM', status: 'Waiting' },
  { reference: 'AP-2043', name: 'Fictional Patient C', service: 'Follow-up', time: '10:00 AM', status: 'Scheduled' },
  { reference: 'AP-2044', name: 'Fictional Patient D', service: 'General consultation', time: '10:30 AM', status: 'Scheduled' },
]

export function PersonnelAppointments() {
  const location = useLocation()
  const reference = location.pathname.split('/').pop()
  const detail = reference !== 'appointments' ? appointments.find((item) => item.reference === reference) : null
  const [filter, setFilter] = useState('All')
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
          <section className="personnel-panel"><h2>Patient and visit</h2><dl className="personnel-detail-list"><div><dt>Patient</dt><dd>{detail.name}</dd></div><div><dt>Service</dt><dd>{detail.service}</dd></div><div><dt>Arrival time</dt><dd>{detail.time}</dd></div></dl></section>
          <section className="personnel-panel"><h2>Available preview actions</h2><div className="personnel-action-stack"><Button onClick={() => setActionOpen(true)}>Check in preview</Button><Button variant="secondary" onClick={() => setActionOpen(true)}><Pencil size={16} /> Reschedule preview</Button></div></section>
        </div>
        <Dialog open={actionOpen} onClose={() => setActionOpen(false)} title="Fictional appointment action">
          <p>This preview does not change a real appointment or queue record.</p>
          <div className="dialog__actions"><Button variant="secondary" onClick={() => setActionOpen(false)}>Close</Button></div>
        </Dialog>
      </div>
    )
  }

  const visible = filter === 'All' ? appointments : appointments.filter((item) => item.status === filter)
  return (
    <div className="personnel-page">
      <div className="personnel-toolbar">
        <label className="personnel-search"><span className="sr-only">Search appointments</span><input type="search" placeholder="Search patient or reference" /></label>
        <div className="personnel-filter-tabs" aria-label="Appointment status filter">
          {['All', 'Checked in', 'Waiting', 'Scheduled'].map((item) => (
            <button type="button" key={item} className={filter === item ? 'is-active' : ''} onClick={() => setFilter(item)}>{item}</button>
          ))}
        </div>
      </div>
      <div className="personnel-table" role="table" aria-label="Today's appointments">
        {visible.map((item) => (
          <Link className="personnel-appointment-row" role="row" to={`/app-preview/personnel/appointments/${item.reference}`} key={item.reference}>
            <span className="personnel-appointment-date"><CalendarDays size={18} /><b>{item.time}</b></span>
            <span><strong>{item.name}</strong><small>{item.service}</small></span>
            <span className="personnel-reference">{item.reference}</span>
            <span className={`personnel-status personnel-status--${item.status.toLowerCase().replace(' ', '-')}`}>{item.status}</span>
            <ChevronRight size={18} />
          </Link>
        ))}
      </div>
    </div>
  )
}
