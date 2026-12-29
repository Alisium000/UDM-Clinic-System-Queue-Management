import { Link } from 'react-router-dom'
import {
  Bell,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock3,
  FileCheck2,
  History,
  Megaphone,
  QrCode,
} from 'lucide-react'
import {
  appointment,
  clinicEvents,
  medicalRequirementPreviewStates,
  notifications,
  patient,
  visits,
} from './fixtures.js'

function OrganicBookingArtwork() {
  return (
    <svg className="patient-card-art" viewBox="0 0 330 190" aria-hidden="true">
      <path d="M328 0H206c20 42 56 38 78 66 28 35 10 75 44 92V0Z" fill="#287a56" opacity=".72" />
      <path d="M330 58c-43 16-43 78-86 132h86V58Z" fill="#dce9df" opacity=".62" />
      <g fill="#76b88a" opacity=".42">
        <rect x="270" y="92" width="32" height="98" rx="5" />
        <rect x="300" y="128" width="30" height="62" rx="5" />
      </g>
      <g fill="none" stroke="#a9cfaf" strokeWidth="8" opacity=".72">
        <path d="M286 190v-48h44" />
      </g>
      <rect x="275" y="104" width="16" height="16" rx="3" fill="#dce9df" />
      <rect x="290" y="112" width="16" height="16" rx="3" fill="#dce9df" />
    </svg>
  )
}

function OrganicQueueArtwork() {
  return (
    <svg className="patient-card-art" viewBox="0 0 330 190" aria-hidden="true">
      <path d="M330 0c-56 36-84 90-58 190h58V0Z" fill="#f7faf6" opacity=".9" />
      <path
        d="M330 0c-34 28-58 44-84 44-15 0-24-7-35-16 48-21 71-35 119-28Z"
        fill="#b9d7ba"
        opacity=".75"
      />
      <g fill="#a1cba4" opacity=".88">
        <rect x="252" y="145" width="34" height="45" rx="6" />
        <rect x="292" y="118" width="38" height="72" rx="6" />
      </g>
      <path d="M246 180h84" stroke="#287a56" strokeWidth="6" strokeLinecap="round" opacity=".55" />
      <path
        d="M272 145c-10-36 18-56 28-66M300 119c9-29 17-36 30-43"
        fill="none"
        stroke="#287a56"
        strokeWidth="4"
        strokeLinecap="round"
        opacity=".65"
      />
      <g fill="#dce9df">
        <circle cx="300" cy="79" r="10" />
        <circle cx="330" cy="76" r="14" />
      </g>
    </svg>
  )
}

export function PatientWelcome({ name = 'Alex' }) {
  const hour = new Intl.DateTimeFormat('en-PH', {
    hour: 'numeric',
    hour12: false,
    timeZone: 'Asia/Manila',
  }).format(new Date())
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'

  return (
    <section className="patient-welcome" aria-labelledby="patient-welcome-title">
      <div>
        <p className="patient-welcome__eyebrow">Your campus clinic</p>
        <h1 id="patient-welcome-title">
          {greeting}, {name}.
        </h1>
        <p className="patient-welcome__prompt">How can we help you today?</p>
      </div>
      <div className="clinic-availability">
        <span>
          <strong>Book a clinic service</strong>
          <small>Fictional appointment dates only</small>
        </span>
        <div className="clinic-availability__mark" aria-hidden="true">
          <CalendarDays size={30} />
        </div>
      </div>
    </section>
  )
}

export function PatientOverview({ name = 'Alex' }) {
  const latestVisit = visits[0]
  const latestEvent = clinicEvents[0]
  const latestNotification = notifications[0]
  const requirementStatus = medicalRequirementPreviewStates.Pending

  return (
    <div className="patient-overview">
      <PatientWelcome name={name} />
      <div className="patient-action-grid">
        <section className="patient-action-card patient-action-card--booking">
          <OrganicBookingArtwork />
          <div className="patient-action-card__icon">
            <CalendarDays size={28} />
          </div>
          <h2>Book an appointment</h2>
          <p>Choose from fictional student appointment slots.</p>
          <Link className="patient-action-card__button" to="/app-preview/patient/appointments/book">
            Book now <ChevronRight size={18} />
          </Link>
        </section>
        <section className="patient-action-card patient-action-card--queue">
          <OrganicQueueArtwork />
          <div className="patient-action-card__icon">
            <QrCode size={28} />
          </div>
          <h2>Medical requirements &amp; QR</h2>
          <p>Review your annual in-person submission status.</p>
          <Link className="patient-action-card__button" to="/app-preview/patient/requirements">
            View requirements <ChevronRight size={18} />
          </Link>
        </section>
      </div>

      <div className="patient-summary-grid">
        <section className="patient-summary-card" aria-labelledby="next-visit-heading">
          <header className="patient-summary-card__header">
            <CalendarDays size={20} aria-hidden="true" />
            <h2 id="next-visit-heading">Your next appointment</h2>
          </header>
          <div className="patient-visit">
            <div
              className="patient-date-block"
              aria-label={`${appointment.dateLabel}, ${appointment.day} ${appointment.month}`}
            >
              <strong>{appointment.dateLabel}</strong>
              <b>{appointment.day}</b>
              <span>{appointment.month}</span>
            </div>
            <div className="patient-visit__copy">
              <h3>{appointment.service}</h3>
              <p>
                <Clock3 size={16} aria-hidden="true" /> {appointment.time}
              </p>
              <span className="patient-status patient-status--confirmed">
                <CheckCircle2 size={15} aria-hidden="true" /> {appointment.status}
              </span>
              <small>Fictional appointment preview · {appointment.reference}</small>
            </div>
            <Link
              className="patient-summary-card__chevron"
              to={`/app-preview/patient/appointments/${appointment.reference}`}
              aria-label="View appointment details"
            >
              <ChevronRight size={22} />
            </Link>
          </div>
          <Link className="patient-summary-card__footer" to="/app-preview/patient/appointments">
            View appointments <ChevronRight size={18} />
          </Link>
        </section>

        <section className="patient-summary-card" aria-labelledby="requirements-summary-heading">
          <header className="patient-summary-card__header">
            <FileCheck2 size={20} aria-hidden="true" />
            <h2 id="requirements-summary-heading">Medical requirements</h2>
          </header>
          <div className="patient-requirements-summary">
            <div>
              <span className="patient-requirements-summary__label">Current academic year</span>
              <span className="requirements-status requirements-status--pending">Pending</span>
            </div>
            <p>{requirementStatus.description}</p>
            <div className="patient-requirements-summary__qr">
              <QrCode size={18} aria-hidden="true" />
              <span>Existing student QR · {patient.qrReference}</span>
            </div>
          </div>
          <Link className="patient-summary-card__footer" to="/app-preview/patient/requirements">
            Review status and submission steps <ChevronRight size={18} />
          </Link>
        </section>
      </div>

      <section
        className="patient-summary-card patient-dashboard-updates"
        aria-labelledby="patient-updates-heading"
      >
        <header className="patient-summary-card__header">
          <Bell size={20} aria-hidden="true" />
          <h2 id="patient-updates-heading">Latest updates</h2>
        </header>
        <ul className="patient-update-list">
          <li>
            <span className="patient-update-list__icon">
              <Megaphone size={18} aria-hidden="true" />
            </span>
            <div>
              <span className="patient-update-list__type">Clinic announcement</span>
              <strong>{latestEvent.title}</strong>
              <small>{latestEvent.date} · Fictional event preview</small>
            </div>
            <Link
              to="/app-preview/patient/events"
              aria-label="View clinic events and announcements"
            >
              <ChevronRight size={20} />
            </Link>
          </li>
          <li>
            <span className="patient-update-list__icon">
              <Bell size={18} aria-hidden="true" />
            </span>
            <div>
              <span className="patient-update-list__type">Notification</span>
              <strong>{latestNotification.title}</strong>
              <small>{latestNotification.description}</small>
            </div>
            <Link to="/app-preview/patient/notifications" aria-label="View notifications">
              <ChevronRight size={20} />
            </Link>
          </li>
          <li>
            <span className="patient-update-list__icon">
              <History size={18} aria-hidden="true" />
            </span>
            <div>
              <span className="patient-update-list__type">Recent medical history</span>
              <strong>{latestVisit.service}</strong>
              <small>
                {latestVisit.date} · {latestVisit.summary}
              </small>
            </div>
            <Link to="/app-preview/patient/history" aria-label="View medical history">
              <ChevronRight size={20} />
            </Link>
          </li>
        </ul>
      </section>
    </div>
  )
}
