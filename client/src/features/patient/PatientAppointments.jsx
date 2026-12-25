import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CalendarDays, CheckCircle2, ChevronLeft, ChevronRight, Clock3, Pencil, X } from 'lucide-react'
import { Button } from '../../components/ui/Button.jsx'
import { Dialog } from '../../components/ui/Dialog.jsx'
import { FormField } from '../../components/ui/FormField.jsx'
import { appointments, appointment } from './fixtures.js'

const services = [
  { name: 'General consultation', description: 'Fictional preview service', availability: 'Available', confirmation: 'Automatic preview' },
  { name: 'Medical certificate review', description: 'Fictional preview service', availability: 'Limited', confirmation: 'Manual preview' },
]

export function PatientAppointments() {
  const [tab, setTab] = useState('upcoming')
  const visible = tab === 'past' ? appointments.filter((item) => item.status === 'Completed') : appointments.filter((item) => item.status !== 'Completed')

  return (
    <div className="patient-page">
      <header className="patient-page__header">
        <div>
          <p className="patient-page__eyebrow">Care schedule</p>
          <h1>Appointments</h1>
          <p>Review upcoming and previous appointment previews.</p>
        </div>
        <Link className="button" to="/app-preview/patient/appointments/book">Book an appointment</Link>
      </header>
      <div className="patient-tabs" role="tablist" aria-label="Appointment filters">
        {['upcoming', 'pending', 'past'].map((value) => (
          <button key={value} type="button" role="tab" aria-selected={tab === value} onClick={() => setTab(value)} className={tab === value ? 'is-active' : ''}>
            {value[0].toUpperCase() + value.slice(1)}
          </button>
        ))}
      </div>
      <div className="patient-list">
        {visible.map((item) => (
          <article className="patient-appointment-row" key={item.reference}>
            <div className="patient-appointment-row__date"><CalendarDays size={20} /><span>{item.date}</span></div>
            <div className="patient-appointment-row__copy">
              <h2>{item.service}</h2>
              <p><Clock3 size={16} /> {item.window}</p>
              <small>Reference {item.reference}</small>
            </div>
            <span className={`patient-status patient-status--${item.status.toLowerCase()}`}>
              {item.status === 'Confirmed' ? <CheckCircle2 size={15} /> : null}{item.status}
            </span>
            <Link className="icon-button" to={`/app-preview/patient/appointments/${item.reference}`} aria-label={`View ${item.reference}`}>
              <ChevronRight size={20} />
            </Link>
          </article>
        ))}
      </div>
    </div>
  )
}

export function AppointmentBooking() {
  const [step, setStep] = useState(1)
  const [service, setService] = useState('')
  const [date, setDate] = useState('')
  const [window, setWindow] = useState('')
  const [reason, setReason] = useState('')
  const [error, setError] = useState('')

  const advance = () => {
    if (step === 1 && !service) return setError('Choose a fictional service to continue.')
    if (step === 2 && (!date || !window)) return setError('Choose a date and arrival window.')
    setError('')
    setStep((value) => Math.min(value + 1, 4))
  }

  return (
    <div className="patient-page patient-booking">
      <Link className="patient-back-link" to="/app-preview/patient/appointments"><ChevronLeft size={18} /> Appointments</Link>
      <header className="patient-page__header">
        <div><p className="patient-page__eyebrow">Preview flow</p><h1>Book an appointment</h1><p>Fictional availability only. No booking will be submitted.</p></div>
      </header>
      <ol className="booking-progress" aria-label="Booking progress">
        {['Service', 'Date & window', 'Review', 'Preview'].map((label, index) => (
          <li key={label} className={step === index + 1 ? 'is-current' : step > index + 1 ? 'is-complete' : ''}><span>{index + 1}</span>{label}</li>
        ))}
      </ol>
      {error ? <div className="patient-inline-error" role="alert">{error}</div> : null}
      {step === 1 ? (
        <section className="booking-section">
          <h2>Choose a service</h2>
          <div className="service-selector">
            {services.map((item) => (
              <label className={`service-option${service === item.name ? ' is-selected' : ''}`} key={item.name}>
                <input type="radio" name="service" value={item.name} checked={service === item.name} onChange={() => setService(item.name)} />
                <span><strong>{item.name}</strong><small>{item.description}</small><em>{item.availability} - {item.confirmation}</em></span>
              </label>
            ))}
          </div>
        </section>
      ) : null}
      {step === 2 ? (
        <section className="booking-section">
          <h2>Choose date and arrival window</h2>
          <div className="booking-fields">
            <FormField label="Fictional date" htmlFor="booking-date">
              <input id="booking-date" type="date" value={date} onChange={(event) => setDate(event.target.value)} />
            </FormField>
            <fieldset className="window-selector"><legend>Arrival window</legend>
              {['9:00 AM - 9:30 AM', '10:30 AM - 11:00 AM', '1:30 PM - 2:00 PM'].map((item) => (
                <label key={item} className={window === item ? 'is-selected' : ''}>
                  <input type="radio" name="window" checked={window === item} onChange={() => setWindow(item)} />
                  {item}
                </label>
              ))}
            </fieldset>
          </div>
          <FormField label="General visit reason (optional)" htmlFor="booking-reason" description="Use only minimal fictional information.">
            <input id="booking-reason" value={reason} onChange={(event) => setReason(event.target.value)} placeholder="Example: general health concern" />
          </FormField>
        </section>
      ) : null}
      {step === 3 ? (
        <section className="booking-section booking-review">
          <h2>Review information</h2>
          <dl><div><dt>Service</dt><dd>{service}</dd></div><div><dt>Date</dt><dd>{date || 'January 28 preview date'}</dd></div><div><dt>Arrival window</dt><dd>{window}</dd></div></dl>
          <p>Arrival windows indicate admission timing and are not guaranteed consultation times.</p>
        </section>
      ) : null}
      {step === 4 ? (
        <section className="booking-section">
          <h2>Preview confirmation</h2>
          <div className="patient-preview-result"><CheckCircle2 size={24} /><div><strong>Automatically confirmed preview</strong><p>This is a simulated result and has not been sent to a server.</p></div></div>
        </section>
      ) : null}
      <div className="booking-actions">
        {step > 1 ? <Button variant="secondary" onClick={() => setStep((value) => value - 1)}>Back</Button> : null}
        {step < 4 ? <Button onClick={advance}>{step === 3 ? 'Preview confirmation' : 'Continue'}</Button> : <Link className="button" to="/app-preview/patient/appointments">Return to appointments</Link>}
      </div>
    </div>
  )
}

export function AppointmentDetails() {
  const { reference = appointment.reference } = useParams()
  const [cancelOpen, setCancelOpen] = useState(false)
  return (
    <div className="patient-page">
      <Link className="patient-back-link" to="/app-preview/patient/appointments"><ChevronLeft size={18} /> Appointments</Link>
      <header className="patient-page__header"><div><p className="patient-page__eyebrow">Appointment details</p><h1>{appointment.service}</h1><p>Reference {reference}</p></div></header>
      <div className="appointment-detail-grid">
        <section className="detail-card"><h2>Visit information</h2><dl><div><dt>Date</dt><dd>Monday, January 28</dd></div><div><dt>Arrival window</dt><dd>{appointment.time}</dd></div><div><dt>Status</dt><dd><span className="patient-status patient-status--confirmed"><CheckCircle2 size={15} /> Confirmed</span></dd></div></dl></section>
        <section className="detail-card"><h2>Check-in preview</h2><p>Non-scannable QR placeholder.</p><div className="qr-placeholder" aria-label="Non-scannable preview QR placeholder"><span /><span /><span /><span /></div><p>Manual reference: {reference}</p><Link className="button button--secondary" to={`/app-preview/patient/appointments/${reference}/check-in`}>Open check-in preview</Link></section>
      </div>
      <div className="detail-actions">
        <Link className="button button--secondary" to={`/app-preview/patient/appointments/${reference}/reschedule`}><Pencil size={16} /> Reschedule</Link>
        <Button variant="secondary" onClick={() => setCancelOpen(true)}><X size={16} /> Cancel appointment</Button>
      </div>
      <Dialog open={cancelOpen} onClose={() => setCancelOpen(false)} title="Cancel appointment preview">
        <p>This preview does not cancel a real appointment. The original appointment remains unchanged until a simulated operation succeeds.</p>
        <div className="dialog__actions"><Button variant="secondary" onClick={() => setCancelOpen(false)}>Keep appointment</Button><Button onClick={() => setCancelOpen(false)}>Preview cancellation</Button></div>
      </Dialog>
    </div>
  )
}

export function ReschedulePage() {
  const { reference = appointment.reference } = useParams()
  return (
    <div className="patient-page"><Link className="patient-back-link" to={`/app-preview/patient/appointments/${reference}`}><ChevronLeft size={18} /> Appointment details</Link>
      <header className="patient-page__header"><div><p className="patient-page__eyebrow">Reschedule preview</p><h1>Choose a replacement window</h1><p>Reference {reference}</p></div></header>
      <section className="booking-section"><h2>Fictional replacement windows</h2><div className="window-selector window-selector--grid">{['January 29 - 10:30 AM', 'January 30 - 1:30 PM', 'February 1 - unavailable'].map((item) => <label key={item} className={item.includes('unavailable') ? 'is-disabled' : ''}><input type="radio" name="replacement" disabled={item.includes('unavailable')} />{item}</label>)}</div></section>
    </div>
  )
}

export function CheckInPage() {
  const { reference = appointment.reference } = useParams()
  const [state, setState] = useState('Available')
  return (
    <div className="patient-page"><Link className="patient-back-link" to={`/app-preview/patient/appointments/${reference}`}><ChevronLeft size={18} /> Appointment details</Link>
      <header className="patient-page__header"><div><p className="patient-page__eyebrow">QR check-in preview</p><h1>Check in</h1><p>Reference {reference}</p></div></header>
      <section className="checkin-card"><div className="qr-placeholder qr-placeholder--large" aria-label="Non-scannable preview QR"><span /><span /><span /><span /></div><p><strong>Token status:</strong> {state}</p><label htmlFor="qr-state">Preview state</label><select id="qr-state" value={state} onChange={(event) => setState(event.target.value)}>{['Available', 'Not yet available', 'Expired', 'Already used', 'Invalid', 'Unavailable'].map((item) => <option key={item}>{item}</option>)}</select><p>Use the manual reference if QR check-in is unavailable. No personal information is encoded.</p></section>
    </div>
  )
}
