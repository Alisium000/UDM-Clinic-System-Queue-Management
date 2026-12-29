import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CalendarDays, CheckCircle2, ChevronLeft, ChevronRight, Clock3, Pencil, X } from 'lucide-react'
import { Button } from '../../components/ui/Button.jsx'
import { Dialog } from '../../components/ui/Dialog.jsx'
import {
  appointment,
  appointmentAvailability,
  appointmentServices,
  appointments,
} from './fixtures.js'

const previewMonth = new Date(2027, 0, 1)
const weekdayLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

function getDateKey(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

function getDateAvailability(serviceId, date) {
  if (date.getDay() === 0) return { status: 'closed', slots: [], sunday: true }

  const record = appointmentAvailability[serviceId]?.[getDateKey(date)]
  if (!record) return { status: 'closed', slots: [] }
  if (record.closed) return { status: 'closed', slots: record.slots }

  const remainingAppointments = record.slots.reduce((total, slot) => total + slot.remaining, 0)
  const availableSlots = record.slots.filter((slot) => slot.remaining > 0).length
  if (remainingAppointments === 0) return { status: 'fully-booked', slots: record.slots }
  if (availableSlots === 1 || remainingAppointments <= 2) {
    return { status: 'limited', slots: record.slots, remainingAppointments }
  }
  return { status: 'available', slots: record.slots, remainingAppointments }
}

function formatBookingDate(dateKey) {
  const [year, month, day] = dateKey.split('-').map(Number)
  return new Intl.DateTimeFormat('en-PH', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(year, month - 1, day))
}

function changeMonth(date, offset) {
  return new Date(date.getFullYear(), date.getMonth() + offset, 1)
}

export function PatientAppointments() {
  const [tab, setTab] = useState('upcoming')
  const visible =
    tab === 'past'
      ? appointments.filter((item) => item.status === 'Completed')
      : tab === 'pending'
        ? appointments.filter((item) => item.status === 'Pending')
        : appointments.filter((item) => item.status === 'Confirmed')

  return (
    <div className="patient-page">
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
  const [timeSlotId, setTimeSlotId] = useState('')
  const [error, setError] = useState('')
  const [month, setMonth] = useState(() => new Date(previewMonth))

  const advance = () => {
    if (step === 1 && !service) return setError('Choose a fictional service to continue.')
    if (step === 2 && (!date || !timeSlotId || !selectedSlot || selectedSlot.remaining < 1)) {
      return setError('Choose an available date and time to continue.')
    }
    setError('')
    setStep((value) => Math.min(value + 1, 4))
  }

  const serviceDetails = appointmentServices.find((item) => item.id === service)
  const dateDetails = date ? formatBookingDate(date) : ''
  const selectedAvailability = date
    ? getDateAvailability(service, new Date(`${date}T12:00:00`))
    : null
  const selectedSlot = selectedAvailability?.slots.find((slot) => slot.id === timeSlotId)
  const monthLabel = new Intl.DateTimeFormat('en-PH', { month: 'long', year: 'numeric' }).format(
    month,
  )
  const year = month.getFullYear()
  const monthIndex = month.getMonth()
  const leadingDays = (new Date(year, monthIndex, 1).getDay() + 6) % 7
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate()
  const calendarCells = [
    ...Array.from({ length: leadingDays }, () => null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ]
  while (calendarCells.length % 7 !== 0) calendarCells.push(null)

  return (
    <div className="patient-page patient-booking">
      <Link className="patient-back-link" to="/app-preview/patient/appointments"><ChevronLeft size={18} /> Appointments</Link>
      <ol className="booking-progress" aria-label="Booking progress">
        {['Service', 'Date & time', 'Review', 'Preview'].map((label, index) => (
          <li key={label} className={step === index + 1 ? 'is-current' : step > index + 1 ? 'is-complete' : ''}><span>{index + 1}</span>{label}</li>
        ))}
      </ol>
      {error ? <div className="patient-inline-error" role="alert">{error}</div> : null}
      <p className="booking-preview-notice" role="note">Fictional availability preview. Dates and capacity are examples, not live clinic data; this flow does not reserve a real appointment.</p>
      {step === 1 ? (
        <section className="booking-section">
          <h2>Choose a clinic service</h2>
          <div className="service-selector">
            {appointmentServices.map((item) => (
              <label className={`service-option${service === item.id ? ' is-selected' : ''}`} key={item.id}>
                <input
                  type="radio"
                  name="service"
                  value={item.id}
                  checked={service === item.id}
                  onChange={() => {
                    setService(item.id)
                    setDate('')
                    setTimeSlotId('')
                    setError('')
                  }}
                />
                <span><strong>{item.name}</strong><small>{item.description}</small><em>Appointment reference prefix: STU</em></span>
              </label>
            ))}
          </div>
        </section>
      ) : null}
      {step === 2 ? (
        <section className="booking-section booking-date-section">
          <h2>Choose an available date and time</h2>
          <p className="booking-service-name">Service: <strong>{serviceDetails?.name}</strong></p>
          <div className="booking-calendar">
            <div className="booking-calendar__header">
              <button
                type="button"
                className="icon-button"
                aria-label="Previous month"
                onClick={() => {
                  setMonth((value) => changeMonth(value, -1))
                  setDate('')
                  setTimeSlotId('')
                }}
              >
                <ChevronLeft size={18} />
              </button>
              <h3 aria-live="polite">{monthLabel}</h3>
              <button
                type="button"
                className="icon-button"
                aria-label="Next month"
                onClick={() => {
                  setMonth((value) => changeMonth(value, 1))
                  setDate('')
                  setTimeSlotId('')
                }}
              >
                <ChevronRight size={18} />
              </button>
            </div>
            <div className="booking-calendar__weekdays" aria-hidden="true">
              {weekdayLabels.map((label) => <span key={label}>{label}</span>)}
            </div>
            <div className="booking-calendar__days" role="group" aria-label={`Appointment dates for ${monthLabel}`}>
              {calendarCells.map((day, index) => {
                if (!day) {
                  return <span className="booking-calendar__empty" aria-hidden="true" key={`empty-${index}`} />
                }
                const dayDate = new Date(year, monthIndex, day)
                const dayKey = getDateKey(dayDate)
                const availability = getDateAvailability(service, dayDate)
                const selected = date === dayKey
                const dayLabel = new Intl.DateTimeFormat('en-PH', {
                  weekday: 'long',
                  month: 'long',
                  day: 'numeric',
                }).format(dayDate)
                const statusLabel = availability.status === 'fully-booked'
                  ? 'fully booked'
                  : availability.status === 'closed'
                    ? availability.sunday
                      ? 'closed, UDM does not operate on Sundays'
                      : 'closed, no preview availability'
                    : `${availability.remainingAppointments} appointments remaining`
                const statusText = availability.status === 'fully-booked'
                  ? 'Full'
                  : availability.status === 'closed'
                    ? 'Closed'
                    : availability.status === 'limited'
                      ? 'Limited'
                      : `${availability.remainingAppointments} left`

                return (
                  <button
                    className={`booking-calendar__day booking-calendar__day--${availability.status}${selected ? ' is-selected' : ''}`}
                    type="button"
                    key={dayKey}
                    disabled={availability.status === 'fully-booked' || availability.status === 'closed'}
                    aria-label={`${dayLabel}, ${statusLabel}`}
                    aria-pressed={selected}
                    onClick={() => {
                      setDate(dayKey)
                      setTimeSlotId('')
                      setError('')
                    }}
                  >
                    <span>{day}</span>
                    <small>{statusText}</small>
                  </button>
                )
              })}
            </div>
            <ul className="booking-calendar__legend" aria-label="Date availability key">
              <li><span className="booking-calendar__legend-mark booking-calendar__legend-mark--available" />Available</li>
              <li><span className="booking-calendar__legend-mark booking-calendar__legend-mark--limited" />Limited</li>
              <li><span className="booking-calendar__legend-mark booking-calendar__legend-mark--full" />Fully booked</li>
              <li><span className="booking-calendar__legend-mark booking-calendar__legend-mark--closed" />Closed</li>
            </ul>
          </div>
          {date ? (
            <fieldset className="window-selector booking-time-selector">
              <legend>Available times for {dateDetails}</legend>
              {selectedAvailability.slots.length > 0 ? selectedAvailability.slots.map((slot) => {
                const full = slot.remaining === 0
                return (
                  <label
                    key={slot.id}
                    className={`${timeSlotId === slot.id ? 'is-selected' : ''}${full ? ' is-disabled' : ''}`}
                  >
                    <input
                      type="radio"
                      name="appointment-time"
                      value={slot.id}
                      disabled={full}
                      checked={timeSlotId === slot.id}
                      onChange={() => setTimeSlotId(slot.id)}
                    />
                    <span>{slot.start} - {slot.end}</span>
                    <small>{full ? 'Fully booked' : `${slot.remaining} of ${slot.capacity} appointments remaining`}</small>
                  </label>
                )
              }) : <p>No appointments are available for this date.</p>}
            </fieldset>
          ) : <p className="booking-calendar__hint">Select an available date to see its appointment times and remaining capacity.</p>}
        </section>
      ) : null}
      {step === 3 ? (
        <section className="booking-section booking-review">
          <h2>Review your appointment</h2>
          <dl><div><dt>Service</dt><dd>{serviceDetails?.name}</dd></div><div><dt>Date</dt><dd>{dateDetails}</dd></div><div><dt>Time</dt><dd>{selectedSlot?.start} - {selectedSlot?.end}</dd></div><div><dt>Remaining capacity in this time</dt><dd>{selectedSlot?.remaining} of {selectedSlot?.capacity}</dd></div></dl>
          <p>This appointment reference is separate from the shared UDM-C on-site queue.</p>
        </section>
      ) : null}
      {step === 4 ? (
        <section className="booking-section">
          <h2>Appointment preview</h2>
          <div className="patient-preview-result"><CheckCircle2 size={24} /><div><strong>Fictional appointment reference: STU-001</strong><p>No appointment was submitted or reserved. Actual availability and concurrent booking protection must be enforced by the future server and database.</p></div></div>
          <p>STU-001 is an appointment reference example. Physical clinic registration uses the separate UDM-C sequence.</p>
        </section>
      ) : null}
      <div className="booking-actions">
        {step > 1 ? <Button variant="secondary" onClick={() => setStep((value) => value - 1)}>Back</Button> : null}
        {step < 4 ? <Button onClick={advance}>{step === 3 ? 'Show confirmation preview' : 'Continue'}</Button> : <Link className="button" to="/app-preview/patient/appointments">Return to appointments</Link>}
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
      <p className="patient-detail-subtitle">
        Online appointment reference: {reference}. Students may use appointments and physical clinic
        visits independently; physical visits use separate UDM-C queue numbers.
      </p>
      <div className="appointment-detail-grid">
        <section className="detail-card"><h2>Visit information</h2><dl><div><dt>Date</dt><dd>Monday, January 28</dd></div><div><dt>Arrival window</dt><dd>{appointment.time}</dd></div><div><dt>Status</dt><dd><span className="patient-status patient-status--confirmed"><CheckCircle2 size={15} /> Confirmed</span></dd></div></dl></section>
        <section className="detail-card"><h2>Appointment check-in</h2><p>One-time token preview for this appointment.</p><div className="qr-placeholder" aria-label="Non-scannable appointment token placeholder"><span /><span /><span /><span /></div><p>Manual reference: {reference}</p><Link className="button button--secondary" to={`/app-preview/patient/appointments/${reference}/check-in`}>Open check-in preview</Link></section>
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
      <p className="patient-detail-subtitle">Reference {reference}</p>
      <section className="booking-section"><h2>Fictional replacement windows</h2><div className="window-selector window-selector--grid">{['January 29 - 10:30 AM', 'January 30 - 1:30 PM', 'February 1 - unavailable'].map((item) => <label key={item} className={item.includes('unavailable') ? 'is-disabled' : ''}><input type="radio" name="replacement" disabled={item.includes('unavailable')} />{item}</label>)}</div></section>
    </div>
  )
}

export function CheckInPage() {
  const { reference = appointment.reference } = useParams()
  const [state, setState] = useState('Available')
  return (
    <div className="patient-page"><Link className="patient-back-link" to={`/app-preview/patient/appointments/${reference}`}><ChevronLeft size={18} /> Appointment details</Link>
      <section className="checkin-card"><div className="qr-placeholder qr-placeholder--large" aria-label="Non-scannable appointment check-in token placeholder"><span /><span /><span /><span /></div><p><strong>Appointment token status:</strong> {state}</p><label htmlFor="qr-state">Preview state</label><select id="qr-state" value={state} onChange={(event) => setState(event.target.value)}>{['Available', 'Not yet available', 'Expired', 'Already used', 'Invalid', 'Unavailable'].map((item) => <option key={item}>{item}</option>)}</select><p>This one-time preview token is for appointment {reference}; it is not a permanent student QR code and contains no personal information.</p></section>
    </div>
  )
}
