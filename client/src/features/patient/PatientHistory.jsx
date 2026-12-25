import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { visits } from './fixtures.js'

export function PatientHistory() {
  const [service, setService] = useState('All services')
  const [status, setStatus] = useState('All statuses')
  const visible = visits.filter((item) => (service === 'All services' || item.service === service) && (status === 'All statuses' || item.status === status))
  return (
    <div className="patient-page">
      <div className="history-filters"><label>Service<select value={service} onChange={(event) => setService(event.target.value)}><option>All services</option><option>General consultation</option><option>Medical certificate review</option></select></label><label>Status<select value={status} onChange={(event) => setStatus(event.target.value)}><option>All statuses</option><option>Completed</option><option>Cancelled</option></select></label></div>
      <div className="patient-list">
        {visible.length > 0 ? visible.map((item) => <article className="patient-appointment-row" key={item.reference}><div className="patient-appointment-row__date"><strong>{item.date}</strong></div><div className="patient-appointment-row__copy"><h2>{item.service}</h2><small>Visit {item.reference} · {item.appointmentReference}</small></div><span className="patient-status patient-status--completed">{item.status}</span><Link className="icon-button" to={`/app-preview/patient/history/${item.reference}`} aria-label={`View ${item.reference}`}><ChevronRight size={20} /></Link></article>) : <div className="notification-empty" role="status"><h2>No matching visits</h2><p>Change the service or status filter to see another preview record.</p></div>}
      </div>
    </div>
  )
}

export function VisitDetails() {
  const { reference } = useParams()
  const visit = visits.find((item) => item.reference === reference)
  if (!visit) return <div className="patient-page"><p>This preview reference is not available.</p><Link className="button" to="/app-preview/patient/history">Back to visit history</Link></div>
  return <div className="patient-page"><Link className="patient-back-link" to="/app-preview/patient/history"><ChevronLeft size={18} /> Visit history</Link><p className="patient-detail-subtitle">{visit.service} · Reference {visit.reference}</p><section className="detail-card"><dl><div><dt>Date</dt><dd>{visit.date}</dd></div><div><dt>Administrative status</dt><dd>{visit.status}</dd></div><div><dt>Related appointment</dt><dd>{visit.appointmentReference}</dd></div></dl></section></div>
}
