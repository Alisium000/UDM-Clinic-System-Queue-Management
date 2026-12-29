import { Link } from 'react-router-dom'
import {
  CalendarDays,
  ChevronRight,
  ClipboardCheck,
  ClipboardList,
  FileCheck2,
  Settings,
  Stethoscope,
  UserRoundPlus,
  Users,
} from 'lucide-react'

const stats = [
  { label: 'Appointments today', value: '24', detail: '18 confirmed', icon: CalendarDays },
  { label: 'Patients served', value: '12', detail: 'Today', icon: Users },
  { label: 'Waiting now', value: '15', detail: 'Medical and Dental', icon: ClipboardList },
  { label: 'Completed', value: '12', detail: 'Of 24 appointments', icon: ClipboardCheck },
  { label: 'Pending', value: '6', detail: 'Awaiting confirmation', icon: CalendarDays },
  { label: 'Requirements', value: '18', detail: 'Awaiting verification', icon: FileCheck2 },
]

const activities = [
  ['Personnel account created', 'Nurse Camille Santos · Personnel', '8:42 AM'],
  ['Service availability updated', 'Oral prophylaxis · Dental', '8:25 AM'],
  ['Appointment schedule adjusted', 'Physician consultation · 9:30 AM', '8:10 AM'],
  ['Requirement status updated', 'Fictional Student C · Verified', '7:55 AM'],
]

export function AdminOverview() {
  return (
    <div className="admin-page admin-overview">
      <section className="admin-welcome">
        <div>
          <p className="admin-welcome__date">Monday, January 28</p>
          <h1>Good morning, Clinic Administrator.</h1>
          <p>Review today's clinic operations and administrative priorities.</p>
        </div>
        <div className="admin-welcome__actions">
          <Link className="button" to="/app-preview/admin/personnel">
            <UserRoundPlus size={17} /> Add personnel
          </Link>
          <Link className="button button--secondary" to="/app-preview/admin/appointments">
            <CalendarDays size={17} /> Manage appointments
          </Link>
        </div>
      </section>

      <section className="admin-stats" aria-label="Clinic-wide statistics">
        {stats.map(({ label, value, detail, icon: Icon }) => (
          <article key={label}>
            <span className="admin-stats__icon" aria-hidden="true"><Icon size={18} /></span>
            <div><p>{label}</p><strong>{value}</strong><small>{detail}</small></div>
          </article>
        ))}
      </section>

      <section className="admin-operations" aria-labelledby="operations-heading">
        <header className="admin-section-header">
          <div><p>Live preview</p><h2 id="operations-heading">Today's operations</h2></div>
          <Link to="/app-preview/admin/queue">Open queue monitoring <ChevronRight size={17} /></Link>
        </header>
        <div className="admin-operation-grid">
          {[
            ['Medical', '8', 'A-014', '5', 'Open'],
            ['Dental', '7', 'D-006', '3', 'Open'],
          ].map(([name, waiting, serving, completed, status]) => (
            <article key={name} className="admin-operation">
              <header>
                <span><Stethoscope size={18} /> {name}</span>
                <span className="admin-status admin-status--success">{status}</span>
              </header>
              <dl>
                <div><dt>Waiting</dt><dd>{waiting}</dd></div>
                <div><dt>Serving</dt><dd>{serving}</dd></div>
                <div><dt>Completed</dt><dd>{completed}</dd></div>
              </dl>
              <p>Fictional operational preview · no real-time monitoring</p>
            </article>
          ))}
        </div>
      </section>

      <div className="admin-overview-grid">
        <section className="admin-panel" aria-labelledby="requirements-heading">
          <header className="admin-panel__header">
            <div><p>Annual submissions</p><h2 id="requirements-heading">Medical requirements</h2></div>
            <Link to="/app-preview/admin/requirements">Manage <ChevronRight size={16} /></Link>
          </header>
          <div className="admin-requirement-summary">
            {[['Pending', 18], ['Received', 42], ['Under verification', 24], ['Verified', 118], ['Follow-up', 7]].map(([label, count]) => (
              <div key={label}><span>{label}</span><strong>{count}</strong></div>
            ))}
          </div>
        </section>

        <section className="admin-panel" aria-labelledby="personnel-heading">
          <header className="admin-panel__header">
            <div><p>Assignment preview</p><h2 id="personnel-heading">Personnel on duty</h2></div>
            <Link to="/app-preview/admin/personnel">Directory <ChevronRight size={16} /></Link>
          </header>
          <div className="admin-personnel-list">
            <div><span>Physician</span><strong>2 assigned</strong></div>
            <div><span>Dentist</span><strong>1 assigned</strong></div>
            <div><span>Nurse</span><strong>3 assigned</strong></div>
            <div><span>Clinic Assistant</span><strong>2 assigned</strong></div>
          </div>
        </section>

        <section className="admin-panel admin-activity" aria-labelledby="activity-heading">
          <header className="admin-panel__header">
            <div><p>Preview activity</p><h2 id="activity-heading">Recent administration</h2></div>
          </header>
          <ul>
            {activities.map(([title, detail, time]) => (
              <li key={title}><span><strong>{title}</strong><small>{detail}</small></span><time>{time}</time></li>
            ))}
          </ul>
        </section>

        <section className="admin-panel admin-quick-actions" aria-labelledby="quick-actions-heading">
          <header className="admin-panel__header"><div><p>Shortcuts</p><h2 id="quick-actions-heading">Quick actions</h2></div></header>
          <div>
            <Link to="/app-preview/admin/personnel"><UserRoundPlus size={18} /> Add personnel</Link>
            <Link to="/app-preview/admin/services"><Settings size={18} /> Manage services</Link>
            <Link to="/app-preview/admin/requirements"><FileCheck2 size={18} /> Review requirements</Link>
            <Link to="/app-preview/admin/reports"><ClipboardCheck size={18} /> View reports</Link>
          </div>
        </section>
      </div>
    </div>
  )
}
