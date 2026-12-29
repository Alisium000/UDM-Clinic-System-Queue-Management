import { useState } from 'react'
import { CalendarDays, Search, Stethoscope } from 'lucide-react'

const queueRecords = [
  { number: 'UDM-C-001', patient: 'Fictional Student A', category: 'Medical', service: 'General consultation', status: 'Serving', time: '8:35 AM', date: '2026-01-28' },
  { number: 'UDM-C-002', patient: 'Fictional Applicant A', category: 'Medical', service: 'Basic infirmary care', status: 'Waiting', time: '8:42 AM', date: '2026-01-28' },
  { number: 'UDM-C-003', patient: 'Fictional Student C', category: 'Dental', service: 'Dental consultation', status: 'Waiting', time: '8:48 AM', date: '2026-01-28' },
  { number: 'UDM-C-004', patient: 'Fictional Student D', category: 'Dental', service: 'Oral prophylaxis', status: 'Completed', time: '8:55 AM', date: '2026-01-28' },
  { number: 'UDM-C-005', patient: 'Fictional Applicant B', category: 'Medical', service: 'Annual physical exam', status: 'Waiting', time: '9:02 AM', date: '2026-01-28' },
]

export function AdminQueue() {
  const [category, setCategory] = useState('All')
  const [status, setStatus] = useState('All')
  const [date, setDate] = useState('2026-01-28')
  const [query, setQuery] = useState('')
  const [history, setHistory] = useState(false)

  const visible = queueRecords.filter((item) =>
    (!date || item.date === date) &&
    (category === 'All' || item.category === category) &&
    (status === 'All' || item.status === status) &&
    `${item.number} ${item.patient} ${item.service}`.toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <div className="admin-page">
      <section className="admin-queue-summary" aria-label="Clinic queue overview">
        {[['Waiting', 15], ['Serving', 2], ['Completed', 12], ['Medical', 8], ['Dental', 7]].map(([label, value]) => (
          <article key={label}><span>{label}</span><strong>{value}</strong></article>
        ))}
      </section>

      <div className="admin-filter-row">
        <label className="admin-search"><Search size={16} /><span className="sr-only">Search queue records</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search UDM-C number or patient" /></label>
        <label><CalendarDays size={16} /><span className="sr-only">Queue date</span><input type="date" value={date} onChange={(event) => setDate(event.target.value)} /></label>
        <label><span className="sr-only">Service category</span><select value={category} onChange={(event) => setCategory(event.target.value)}>{['All', 'Medical', 'Dental'].map((item) => <option key={item}>{item}</option>)}</select></label>
        <label><span className="sr-only">Queue status</span><select value={status} onChange={(event) => setStatus(event.target.value)}>{['All', 'Waiting', 'Serving', 'Completed', 'Cancelled'].map((item) => <option key={item}>{item}</option>)}</select></label>
        <button type="button" className={`admin-history-toggle${history ? ' is-active' : ''}`} aria-pressed={history} onClick={() => setHistory((value) => !value)}>Historical preview</button>
      </div>

      <div className="admin-queue-sections">
        {['Medical', 'Dental'].map((serviceCategory) => {
          const records = visible.filter((item) => item.category === serviceCategory)
          return (
            <section className="admin-panel" key={serviceCategory} aria-labelledby={`admin-${serviceCategory}-queue`}>
              <header className="admin-panel__header">
                <div><p>Clinic queue</p><h2 id={`admin-${serviceCategory}-queue`}>{serviceCategory}</h2></div>
              </header>
              {records.length ? (
                <div className="admin-queue-list">
                  {records.map((item) => (
                    <article key={item.number}>
                      <strong className="numeric">{item.number}</strong>
                      <div><b>{item.patient}</b><small>{item.service}</small></div>
                      <time>{item.time}</time>
                      <span className={`admin-status admin-status--${item.status === 'Completed' ? 'success' : item.status === 'Serving' ? 'information' : 'warning'}`}>{item.status}</span>
                    </article>
                  ))}
                </div>
              ) : <p className="admin-empty">No {serviceCategory.toLowerCase()} queue records match this view.</p>}
            </section>
          )
        })}
      </div>

      <section className="admin-panel admin-number-rule" aria-labelledby="queue-rule-heading">
        <span className="admin-number-rule__icon" aria-hidden="true"><Stethoscope size={20} /></span>
        <div><p>Shared physical registration sequence</p><h2 id="queue-rule-heading">UDM-C · daily reset</h2><small>Medical and Dental share one sequence. Completed or cancelled numbers are not recycled; historical dates keep distinct records.</small></div>
      </section>
    </div>
  )
}
