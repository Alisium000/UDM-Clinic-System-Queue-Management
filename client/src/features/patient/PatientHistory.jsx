import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { visits } from './fixtures.js'

export function PatientHistory() {
  const [service, setService] = useState('All services')
  const [status, setStatus] = useState('All statuses')
  const visible = visits.filter(
    (item) =>
      (service === 'All services' || item.service === service) &&
      (status === 'All statuses' || item.status === status),
  )

  return (
    <div className="patient-page">
      <div className="history-filters">
        <label>
          Service
          <select value={service} onChange={(event) => setService(event.target.value)}>
            <option>All services</option>
            <option>General consultation</option>
            <option>Medical certificate review</option>
          </select>
        </label>
        <label>
          Status
          <select value={status} onChange={(event) => setStatus(event.target.value)}>
            <option>All statuses</option>
            <option>Completed</option>
            <option>Cancelled</option>
          </select>
        </label>
      </div>
      <div className="patient-list">
        {visible.length > 0 ? (
          visible.map((item) => (
            <article className="patient-appointment-row" key={item.reference}>
              <div className="patient-appointment-row__date">
                <strong>{item.date}</strong>
              </div>
              <div className="patient-appointment-row__copy">
                <h2>{item.service}</h2>
                <small>Attending: {item.attendingPersonnel}</small>
                <small>
                  Visit {item.reference} · Appointment {item.appointmentReference}
                </small>
                <p>{item.summary}</p>
              </div>
              <span className={`patient-status patient-status--${item.status.toLowerCase()}`}>
                {item.status}
              </span>
              <Link
                className="icon-button"
                to={`/app-preview/patient/history/${item.reference}`}
                aria-label={`View ${item.reference}`}
              >
                <ChevronRight size={20} />
              </Link>
            </article>
          ))
        ) : (
          <div className="notification-empty" role="status">
            <h2>No matching visits</h2>
            <p>Change the service or status filter to see another preview record.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export function VisitDetails() {
  const { pathname } = useLocation()
  const reference = pathname.split('/').filter(Boolean).pop()
  const visit = visits.find((item) => item.reference === reference)

  if (!visit) {
    return (
      <div className="patient-page">
        <p>This preview reference is not available.</p>
        <Link className="button" to="/app-preview/patient/history">
          Back to medical history
        </Link>
      </div>
    )
  }

  return (
    <div className="patient-page">
      <Link className="patient-back-link" to="/app-preview/patient/history">
        <ChevronLeft size={18} /> Medical history
      </Link>
      <p className="patient-detail-subtitle">
        {visit.service} · Visit {visit.reference}
      </p>
      <section className="detail-card">
        <h2>Visit summary</h2>
        <dl>
          <div>
            <dt>Date</dt>
            <dd>{visit.date}</dd>
          </div>
          <div>
            <dt>Clinic service</dt>
            <dd>{visit.service}</dd>
          </div>
          <div>
            <dt>Attending personnel</dt>
            <dd>{visit.attendingPersonnel}</dd>
          </div>
          <div>
            <dt>Visit status</dt>
            <dd>{visit.status}</dd>
          </div>
          <div>
            <dt>Related appointment reference</dt>
            <dd>{visit.appointmentReference}</dd>
          </div>
          <div>
            <dt>Patient-facing summary</dt>
            <dd>{visit.summary}</dd>
          </div>
        </dl>
        <p className="settings-note">
          This brief preview is not a full electronic medical record and does not include detailed
          clinical notes.
        </p>
      </section>
    </div>
  )
}
