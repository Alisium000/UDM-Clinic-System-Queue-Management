import { Link } from 'react-router-dom'
import {
  CalendarDays,
  ChevronRight,
  ClipboardCheck,
  ClipboardList,
  Siren,
  Stethoscope,
  UserRoundPlus,
  QrCode,
} from 'lucide-react'

const schedule = [
  { time: '9:00 AM', reference: 'AP-2041', name: 'Fictional Patient A', service: 'General consultation', status: 'Checked in' },
  { time: '9:30 AM', reference: 'AP-2042', name: 'Fictional Patient B', service: 'Medical certificate', status: 'Waiting' },
  { time: '10:00 AM', reference: 'AP-2043', name: 'Fictional Patient C', service: 'Follow-up', status: 'Scheduled' },
]

export function PersonnelOverview() {
  return (
    <div className="personnel-overview personnel-page">
      <header className="personnel-page-header">
        <div>
          <p className="personnel-page-header__context">Clinic operations</p>
          <h1>Good morning, Nurse</h1>
          <p>Monday, January 28 · Fictional operational preview</p>
        </div>
        <div className="personnel-page-header__actions">
          <Link className="button button--secondary" to="/app-preview/personnel/check-in/walk-in">
            <UserRoundPlus size={17} /> Register walk-in
          </Link>
          <Link className="button" to="/app-preview/personnel/check-in">
            <ClipboardCheck size={17} /> Check in patient
          </Link>
          <Link className="button button--secondary" to="/app-preview/personnel/qr-registration">
            <QrCode size={17} /> Shared clinic QR
          </Link>
        </div>
      </header>

      <section className="personnel-stats" aria-label="Clinic workload">
        <article><span><CalendarDays size={18} /></span><div><p>Appointments</p><strong>24</strong><small>18 checked in</small></div></article>
        <article><span><ClipboardList size={18} /></span><div><p>Waiting</p><strong>15</strong><small>Across 3 lanes</small></div></article>
        <article><span><Siren size={18} /></span><div><p>Urgent cases</p><strong>2</strong><small>1 awaiting review</small></div></article>
        <article><span><Stethoscope size={18} /></span><div><p>Completed</p><strong>12</strong><small>Today</small></div></article>
      </section>

      <div className="personnel-overview-grid">
        <section className="personnel-panel personnel-schedule">
          <header>
            <div><p>Today's schedule</p><h2>Upcoming appointments</h2></div>
            <Link to="/app-preview/personnel/appointments">View all <ChevronRight size={16} /></Link>
          </header>
          <div className="personnel-schedule-list">
            {schedule.map((item) => (
              <Link to={`/app-preview/personnel/appointments/${item.reference}`} className="personnel-schedule-row" key={item.reference}>
                <time>{item.time}</time>
                <div><strong>{item.name}</strong><small>{item.service} · {item.reference}</small></div>
                <span className={`personnel-status personnel-status--${item.status.toLowerCase().replace(' ', '-')}`}>{item.status}</span>
                <ChevronRight size={17} />
              </Link>
            ))}
          </div>
        </section>

        <section className="personnel-panel personnel-now">
          <header><div><p>Now serving</p><h2>A-014</h2></div><span>General consultation</span></header>
          <dl>
            <div><dt>Waiting</dt><dd>15</dd></div>
            <div><dt>In consultation</dt><dd>4</dd></div>
            <div><dt>Completed</dt><dd>12</dd></div>
          </dl>
          <Link className="button" to="/app-preview/personnel/queue">Open queue management</Link>
        </section>
      </div>
    </div>
  )
}
