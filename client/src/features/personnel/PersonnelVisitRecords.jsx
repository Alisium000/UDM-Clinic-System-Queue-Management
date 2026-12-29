import { useState } from 'react'
import { CalendarDays, Search } from 'lucide-react'
import { Dialog } from '../../components/ui/Dialog.jsx'
import { Button } from '../../components/ui/Button.jsx'

const records = [
  { reference: 'VR-8001', name: 'Fictional Patient A', category: 'UDM student', service: 'Physician consultation', date: '2026-01-28', displayDate: 'January 28, 9:15 AM', status: 'Completed', submitted: 'Submitted by reception', queue: 'UDM-C-014' },
  { reference: 'VR-8002', name: 'Fictional Applicant B', category: 'Non-student applicant', service: 'Annual physical examination', date: '2026-01-28', displayDate: 'January 28, 8:40 AM', status: 'Completed', submitted: 'Shared QR registration', queue: 'UDM-C-013' },
  { reference: 'VR-8003', name: 'Fictional Patient C', category: 'UDM student', service: 'Dental consultation', date: '2026-01-27', displayDate: 'January 27, 3:20 PM', status: 'Completed', submitted: 'Manual walk-in preview', queue: 'UDM-C-009' },
]

export function PersonnelVisitRecords() {
  const [query, setQuery] = useState('')
  const [date, setDate] = useState('')
  const [service, setService] = useState('All')
  const [selected, setSelected] = useState(null)
  const visible = records.filter((item) => {
    const matchesQuery = `${item.reference} ${item.name} ${item.category} ${item.service}`.toLowerCase().includes(query.toLowerCase())
    return matchesQuery && (!date || item.date === date) && (service === 'All' || item.service === service)
  })
  return (
    <div className="personnel-page">
      <div className="personnel-record-toolbar">
        <label className="personnel-search personnel-record-search"><Search size={17} /><span className="sr-only">Search visit records</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search patient, service or reference" /></label>
        <label className="personnel-record-filter"><CalendarDays size={17} /><span className="sr-only">Filter by date</span><input type="date" value={date} onChange={(event) => setDate(event.target.value)} /></label>
        <label className="personnel-record-filter"><span className="sr-only">Filter by clinic service</span><select value={service} onChange={(event) => setService(event.target.value)}><option>All</option>{records.map((item) => item.service).filter((value, index, values) => values.indexOf(value) === index).map((value) => <option key={value}>{value}</option>)}</select></label>
      </div>
      <div className="personnel-record-list">
        {visible.length ? visible.map((item) => (
          <button type="button" className="personnel-panel personnel-record-row" key={item.reference} onClick={() => setSelected(item)}>
            <div><p>{item.date}</p><h2>{item.name}</h2><small>{item.service} · {item.reference}</small></div>
            <span className="personnel-record-category">{item.category}</span>
            <span className="personnel-status personnel-status--completed">{item.status}</span>
          </button>
        )) : <div className="personnel-empty-record">No matching fictional visit records.</div>}
      </div>
      <Dialog open={Boolean(selected)} onClose={() => setSelected(null)} title="Fictional visit record">
        {selected ? (
          <dl className="personnel-detail-list">
            <div><dt>Patient</dt><dd>{selected.name}</dd></div>
            <div><dt>Category</dt><dd>{selected.category}</dd></div>
            <div><dt>Service</dt><dd>{selected.service}</dd></div>
            <div><dt>Visit date</dt><dd>{selected.displayDate}</dd></div>
            <div><dt>Queue</dt><dd>{selected.queue}</dd></div>
            <div><dt>Submission</dt><dd>{selected.submitted}</dd></div>
          </dl>
        ) : null}
        <div className="dialog__actions"><Button variant="secondary" onClick={() => setSelected(null)}>Close</Button></div>
      </Dialog>
    </div>
  )
}
