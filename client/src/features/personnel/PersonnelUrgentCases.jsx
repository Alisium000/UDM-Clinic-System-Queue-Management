import { useState } from 'react'
import { AlertTriangle, Plus } from 'lucide-react'
import { Button } from '../../components/ui/Button.jsx'
import { Dialog } from '../../components/ui/Dialog.jsx'
import { FormField } from '../../components/ui/FormField.jsx'

const cases = [
  { reference: 'UC-041', name: 'Fictional Patient E', priority: 'Priority 1', status: 'Awaiting review', reason: 'Chest discomfort' },
  { reference: 'UC-042', name: 'Fictional Patient F', priority: 'Priority 2', status: 'Registered', reason: 'Severe pain' },
]

export function PersonnelUrgentCases() {
  const [open, setOpen] = useState(false)
  return (
    <div className="personnel-page">
      <div className="personnel-page-toolbar">
        <p><AlertTriangle size={17} /> 2 fictional urgent cases</p>
        <Button onClick={() => setOpen(true)}><Plus size={17} /> Register urgent case</Button>
      </div>
      <div className="personnel-urgent-grid">
        {cases.map((item) => (
          <article className="personnel-panel personnel-urgent-card" key={item.reference}>
            <header><span><AlertTriangle size={18} /></span><div><p>{item.priority}</p><h2>{item.name}</h2></div></header>
            <dl><div><dt>Reference</dt><dd>{item.reference}</dd></div><div><dt>Reason</dt><dd>{item.reason}</dd></div><div><dt>Status</dt><dd>{item.status}</dd></div></dl>
            <Button variant="secondary">Open preview</Button>
          </article>
        ))}
      </div>
      <Dialog open={open} onClose={() => setOpen(false)} title="Register fictional urgent case">
        <div className="personnel-form-grid">
          <FormField label="Patient name" htmlFor="urgent-name"><input id="urgent-name" placeholder="Fictional patient name" /></FormField>
          <FormField label="Priority" htmlFor="urgent-priority"><select id="urgent-priority"><option>Priority 1</option><option>Priority 2</option><option>Priority 3</option></select></FormField>
        </div>
        <FormField label="Brief reason" htmlFor="urgent-reason"><input id="urgent-reason" placeholder="Minimal fictional reason" /></FormField>
        <div className="dialog__actions"><Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button><Button onClick={() => setOpen(false)}>Preview registration</Button></div>
      </Dialog>
    </div>
  )
}
