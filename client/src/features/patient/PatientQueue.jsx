import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Clock3, TicketCheck } from 'lucide-react'
import { Button } from '../../components/ui/Button.jsx'
import { Dialog } from '../../components/ui/Dialog.jsx'

export function PatientQueue() {
  const [leaveOpen, setLeaveOpen] = useState(false)
  const [scenario, setScenario] = useState('No active queue')
  const active = scenario !== 'No active queue'
  return (
    <div className="patient-page">
      {import.meta.env.DEV ? (
        <div className="queue-scenario-control">
          <label htmlFor="queue-scenario">Fictional preview state</label>
          <select id="queue-scenario" value={scenario} onChange={(event) => setScenario(event.target.value)}>
            {['No active queue', 'Awaiting check-in', 'Waiting', 'Called', 'In consultation', 'Paused or delayed', 'Completed', 'Cancelled or expired'].map((state) => <option key={state}>{state}</option>)}
          </select>
        </div>
      ) : null}
      {active ? (
        <section className="queue-ticket queue-ticket--active">
          <div className="queue-ticket__icon"><TicketCheck size={30} /></div>
          <div>
            <p>Queue A-104 · General consultation</p>
            <h2>{scenario}</h2>
            <span>{scenario === 'Awaiting check-in' ? 'Complete physical check-in at the clinic.' : scenario === 'Called' ? 'Proceed to the designated clinic area.' : 'Estimated waiting range: 30–45 minutes. Not guaranteed.'}</span>
          </div>
        </section>
      ) : (
        <section className="queue-ticket">
          <div className="queue-ticket__icon"><TicketCheck size={30} /></div>
          <div><p>Current queue entry</p><h2>No active queue</h2><span>You are not currently waiting.</span></div>
          <Link className="button" to="/app-preview/patient/queue/join">Join the queue</Link>
        </section>
      )}
      {active && !['Completed', 'Cancelled or expired'].includes(scenario) ? <button className="patient-text-button" type="button" onClick={() => setLeaveOpen(true)}>Leave queue preview</button> : null}
      <Dialog open={leaveOpen} onClose={() => setLeaveOpen(false)} title="Leave queue preview"><p>This action is simulated and does not remove a real queue entry.</p><div className="dialog__actions"><Button variant="secondary" onClick={() => setLeaveOpen(false)}>Keep preview</Button><Button onClick={() => setLeaveOpen(false)}>Confirm preview</Button></div></Dialog>
    </div>
  )
}

export function QueueJoin() {
  const [service, setService] = useState('')
  const [confirmed, setConfirmed] = useState(false)
  const [availability, setAvailability] = useState('Available')
  const [error, setError] = useState('')
  const services = [
    { name: 'General consultation', detail: 'Fictional wait range: 30-45 min' },
    { name: 'Medical certificate review', detail: 'Fictional appointment-only preview' },
  ]

  const confirm = () => {
    if (!service) return setError('Choose a fictional walk-in service.')
    setError('')
    setConfirmed(true)
  }

  return (
    <div className="patient-page"><Link className="patient-back-link" to="/app-preview/patient/queue"><ChevronLeft size={18} /> My queue</Link>
      {error ? <div className="patient-inline-error" role="alert">{error}</div> : null}
      {!confirmed ? <>
        <section className="booking-section"><h2>Walk-in availability</h2><label className="availability-select" htmlFor="walkin-availability">Preview availability</label><select id="walkin-availability" value={availability} onChange={(event) => setAvailability(event.target.value)}>{['Available', 'Unavailable', 'Appointment-only', 'Clinic closed', 'Capacity reached', 'Already holding an active queue', 'Temporary interruption'].map((item) => <option key={item}>{item}</option>)}</select></section>
        <section className="booking-section"><h2>Choose a service</h2><div className="service-selector">{services.map((item) => <label className={`service-option${service === item.name ? ' is-selected' : ''}`} key={item.name}><input type="radio" name="walkin-service" checked={service === item.name} onChange={() => setService(item.name)} /><span><strong>{item.name}</strong><small>{item.detail}</small></span></label>)}</div></section>
        <section className="booking-section"><h2>Physical arrival</h2><p>Please arrive at the clinic and complete the physical check-in process required by clinic operations. Estimated waiting ranges are fictional and not guarantees.</p></section>
        <div className="booking-actions"><Button onClick={confirm} disabled={availability !== 'Available'}>Preview queue entry</Button></div>
      </> : <section className="queue-result"><TicketCheck size={28} /><h2>Fictional queue reference</h2><b>A-104</b><p><Clock3 size={16} /> Estimated range: 30-45 minutes</p><small>This preview does not reserve a real place in queue.</small><Link className="button" to="/app-preview/patient/queue">Return to My queue <ChevronRight size={18} /></Link></section>}
    </div>
  )
}
