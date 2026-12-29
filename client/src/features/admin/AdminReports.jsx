import { useState } from 'react'
import { Download, RefreshCw } from 'lucide-react'
import { Button } from '../../components/ui/Button.jsx'
import { Dialog } from '../../components/ui/Dialog.jsx'

const visitData = [
  ['Mon', 14, 8],
  ['Tue', 18, 10],
  ['Wed', 16, 9],
  ['Thu', 20, 11],
  ['Fri', 15, 7],
]

export function AdminReports() {
  const [range, setRange] = useState('Weekly')
  const [custom, setCustom] = useState(false)
  const [exportOpen, setExportOpen] = useState(false)
  const [exportReady, setExportReady] = useState(false)

  return (
    <div className="admin-page">
      <div className="admin-report-toolbar">
        <div className="admin-tabs" role="tablist" aria-label="Report period">
          {['Daily', 'Weekly', 'Monthly'].map((item) => <button type="button" role="tab" aria-selected={range === item} className={range === item ? 'is-active' : ''} onClick={() => { setRange(item); setCustom(false) }} key={item}>{item}</button>)}
        </div>
        <label><span>Custom range</span><input type="checkbox" checked={custom} onChange={(event) => setCustom(event.target.checked)} /></label>
        {custom ? <><label><span className="sr-only">Start date</span><input type="date" /></label><label><span className="sr-only">End date</span><input type="date" /></label></> : null}
        <Button variant="secondary" onClick={() => setExportOpen(true)}><Download size={17} /> Export preview</Button>
      </div>

      <section className="admin-report-stats" aria-label="Report summary">
        {[['Total visits', '83', 'Selected period'], ['Appointments', '96', '24 today'], ['Completed', '72', '75% of appointments'], ['Cancelled', '8', '8% of appointments']].map(([label, value, detail]) => (
          <article key={label}><span>{label}</span><strong>{value}</strong><small>{detail}</small></article>
        ))}
      </section>

      <div className="admin-report-grid">
        <section className="admin-panel admin-chart-panel" aria-labelledby="visit-trend-heading">
          <header className="admin-panel__header"><div><p>{range} summary</p><h2 id="visit-trend-heading">Clinic visits</h2></div></header>
          <div className="admin-line-chart" aria-label="Fictional visit bar chart">
            {visitData.map(([day, medical, dental]) => (
              <div className="admin-line-chart__day" key={day}>
                <div className="admin-line-chart__bars"><span className="admin-line-chart__medical" style={{ height: `${medical * 4}px` }} title={`${medical} medical visits`} /><span className="admin-line-chart__dental" style={{ height: `${dental * 4}px` }} title={`${dental} dental visits`} /></div>
                <small>{day}</small>
              </div>
            ))}
          </div>
          <div className="admin-chart-legend"><span><i className="medical" /> Medical</span><span><i className="dental" /> Dental</span></div>
        </section>

        <section className="admin-panel admin-chart-panel" aria-labelledby="utilization-heading">
          <header className="admin-panel__header"><div><p>Service mix</p><h2 id="utilization-heading">Utilization</h2></div></header>
          <div className="admin-donut-layout">
            <div className="admin-donut" role="img" aria-label="58 percent Medical and 42 percent Dental utilization"><span>58%<small>Medical</small></span></div>
            <dl><div><dt><i className="medical" /> Medical</dt><dd>58%</dd></div><div><dt><i className="dental" /> Dental</dt><dd>42%</dd></div></dl>
          </div>
        </section>

        <section className="admin-panel" aria-labelledby="service-volume-heading">
          <header className="admin-panel__header"><div><p>Appointment volume</p><h2 id="service-volume-heading">Top services</h2></div></header>
          <div className="admin-service-volume">
            {[['General consultation', 28], ['Annual physical exam', 18], ['Dental consultation', 16], ['Oral prophylaxis', 12], ['Basic infirmary care', 10]].map(([name, value]) => (
              <div key={name}><span>{name}</span><div><i style={{ width: `${value * 3}px` }} /></div><strong>{value}</strong></div>
            ))}
          </div>
        </section>

        <section className="admin-panel" aria-labelledby="requirements-report-heading">
          <header className="admin-panel__header"><div><p>Academic year 2026-2027</p><h2 id="requirements-report-heading">Requirements</h2></div></header>
          <div className="admin-requirement-bars">
            {[['Verified', 118, 'success'], ['Under verification', 24, 'information'], ['Received', 42, 'information'], ['Pending', 18, 'warning'], ['Follow-up', 7, 'critical']].map(([name, value, tone]) => (
              <div key={name}><span>{name}</span><strong>{value}</strong><i className={`admin-requirement-bars__${tone}`} /></div>
            ))}
          </div>
        </section>
      </div>

      <Dialog open={exportOpen} onClose={() => setExportOpen(false)} title="Export report preview">
        <p>Select an export format for a local preview. No report file or server export is generated in this milestone.</p>
        <div className="admin-export-options" role="group" aria-label="Export format">
          {['PDF', 'CSV', 'Spreadsheet'].map((format) => <button type="button" key={format} onClick={() => setExportReady(true)}>{format}</button>)}
        </div>
        {exportReady ? <p className="admin-inline-success" role="status"><RefreshCw size={15} /> Preview export is ready only for demonstration; no file was downloaded.</p> : null}
        <div className="dialog__actions"><Button onClick={() => setExportOpen(false)}>Close preview</Button></div>
      </Dialog>
    </div>
  )
}
