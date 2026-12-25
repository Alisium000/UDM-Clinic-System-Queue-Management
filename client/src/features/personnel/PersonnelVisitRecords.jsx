import { useState } from 'react'
import { Search } from 'lucide-react'

const records = [
  { reference: 'VR-8001', name: 'Fictional Patient A', service: 'General consultation', date: 'January 28, 9:15 AM', status: 'Completed' },
  { reference: 'VR-8002', name: 'Fictional Patient B', service: 'Medical certificate', date: 'January 28, 8:40 AM', status: 'Completed' },
  { reference: 'VR-8003', name: 'Fictional Patient C', service: 'Follow-up', date: 'January 27, 3:20 PM', status: 'Completed' },
]

export function PersonnelVisitRecords() {
  const [query, setQuery] = useState('')
  const visible = records.filter((item) => `${item.reference} ${item.name} ${item.service}`.toLowerCase().includes(query.toLowerCase()))
  return (
    <div className="personnel-page">
      <label className="personnel-search personnel-record-search"><Search size={17} /><span className="sr-only">Search visit records</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search patient, service or reference" /></label>
      <div className="personnel-record-list">
        {visible.length ? visible.map((item) => (
          <article className="personnel-panel personnel-record-row" key={item.reference}>
            <div><p>{item.date}</p><h2>{item.name}</h2><small>{item.service} · {item.reference}</small></div>
            <span className="personnel-status personnel-status--completed">{item.status}</span>
          </article>
        )) : <div className="personnel-empty-record">No matching fictional visit records.</div>}
      </div>
    </div>
  )
}
