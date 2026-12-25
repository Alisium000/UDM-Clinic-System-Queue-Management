import { useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { QrCode, Search, UserRoundPlus } from 'lucide-react'
import { Button } from '../../components/ui/Button.jsx'
import { FormField } from '../../components/ui/FormField.jsx'

export function PersonnelCheckIn() {
  const location = useLocation()
  const [searchParams] = useSearchParams()
  const queryMethod = searchParams.get('method')
  const initialMethod =
    location.pathname.endsWith('/walk-in')
      ? 'walk-in'
      : queryMethod === 'manual'
        ? 'manual'
        : 'qr'
  const [method, setMethod] = useState(initialMethod)
  const [reference, setReference] = useState('')
  const [complete, setComplete] = useState(false)

  return (
    <div className="personnel-page personnel-checkin">
      <div className="personnel-tabs" role="tablist" aria-label="Patient check-in method">
        <button type="button" role="tab" aria-selected={method === 'qr'} className={method === 'qr' ? 'is-active' : ''} onClick={() => setMethod('qr')}><QrCode size={17} /> QR check-in</button>
        <button type="button" role="tab" aria-selected={method === 'manual'} className={method === 'manual' ? 'is-active' : ''} onClick={() => setMethod('manual')}><Search size={17} /> Manual reference</button>
        <button type="button" role="tab" aria-selected={method === 'walk-in'} className={method === 'walk-in' ? 'is-active' : ''} onClick={() => setMethod('walk-in')}><UserRoundPlus size={17} /> Walk-in registration</button>
      </div>

      {method === 'qr' ? (
        <section className="personnel-panel personnel-checkin-panel">
          <div className="personnel-qr" aria-label="Non-scannable fictional QR placeholder"><span /><span /><span /><span /></div>
          <div><p className="personnel-panel__label">Patient presentation</p><h2>Scan a clinic QR pass</h2><p>Preview-only display. No camera or personal information is accessed.</p><Button variant="secondary" onClick={() => setComplete(true)}>Preview successful scan</Button></div>
        </section>
      ) : null}

      {method === 'manual' ? (
        <section className="personnel-panel personnel-checkin-form">
          <h2>Find appointment by reference</h2>
          <FormField label="Appointment or queue reference" htmlFor="personnel-reference">
            <input id="personnel-reference" value={reference} onChange={(event) => setReference(event.target.value)} placeholder="Example: AP-2041 or A-015" />
          </FormField>
          <Button onClick={() => setComplete(reference.trim().length > 0)}>Preview manual check-in</Button>
        </section>
      ) : null}

      {method === 'walk-in' ? (
        <section className="personnel-panel personnel-checkin-form">
          <h2>Register a fictional walk-in</h2>
          <div className="personnel-form-grid">
            <FormField label="Patient name" htmlFor="walkin-name"><input id="walkin-name" placeholder="Fictional patient name" /></FormField>
            <FormField label="Service lane" htmlFor="walkin-service"><select id="walkin-service" defaultValue="general"><option value="general">General consultation</option><option value="certificate">Medical certificate</option><option value="followup">Follow-up / Others</option></select></FormField>
          </div>
          <FormField label="Visit reason" htmlFor="walkin-reason" description="Use minimal fictional information in this preview."><input id="walkin-reason" placeholder="Brief fictional reason" /></FormField>
          <Button onClick={() => setComplete(true)}>Preview walk-in registration</Button>
        </section>
      ) : null}

      {complete ? (
        <div className="personnel-preview-result" role="status">
          <strong>Preview result ready</strong>
          <p>This is a frontend-only simulation. No patient or queue record was changed.</p>
          <Link to="/app-preview/personnel/queue">View fictional queue</Link>
        </div>
      ) : null}
    </div>
  )
}
