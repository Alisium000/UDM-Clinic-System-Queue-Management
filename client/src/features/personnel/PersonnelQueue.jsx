import {
  CalendarDays,
  ChevronDown,
  ClipboardPlus,
  Clock3,
  Ellipsis,
  Pause,
  Play,
  RotateCcw,
  Search,
  Stethoscope,
  UserRoundCheck,
} from 'lucide-react'
import { useState } from 'react'
import { Dialog } from '../../components/ui/Dialog.jsx'
import { Button } from '../../components/ui/Button.jsx'

const lanes = [
  {
    title: 'General consultation',
    type: 'Walk-in',
    icon: Stethoscope,
    count: 8,
    rows: [
      ['A-015', '8 min'],
      ['A-016', '12 min'],
      ['A-017', '17 min'],
      ['A-018', '22 min'],
    ],
  },
  {
    title: 'Medical certificate',
    type: 'Walk-in',
    icon: ClipboardPlus,
    count: 4,
    rows: [
      ['B-003', '6 min'],
      ['B-004', '11 min'],
      ['B-005', '16 min'],
      ['B-006', '20 min'],
    ],
  },
  {
    title: 'Follow-up / Others',
    type: 'Walk-in',
    icon: ClipboardPlus,
    count: 3,
    rows: [
      ['C-002', '7 min'],
      ['C-003', '13 min'],
      ['C-004', '18 min'],
    ],
  },
]

export function PersonnelQueue() {
  const [nowServing, setNowServing] = useState('A-014')
  const [queuePaused, setQueuePaused] = useState(false)
  const [viewMode, setViewMode] = useState('lanes')
  const [query, setQuery] = useState('')
  const [expandedLane, setExpandedLane] = useState(null)
  const allQueueRows = lanes.flatMap((lane) => lane.rows.map(([reference, wait]) => ({ reference, wait, lane: lane.title })))
  const visibleQueueRows = allQueueRows.filter((item) => `${item.reference} ${item.lane}`.toLowerCase().includes(query.toLowerCase()))

  return (
    <div className="personnel-queue">
      <header className="queue-page-header">
        <div>
          <p className="queue-page-header__context">Clinic operations</p>
          <h1>Queue management</h1>
          <p>Manage today's walk-in queue, call patients, and track service flow.</p>
        </div>
        <div className="queue-page-header__actions">
          <button className="clinic-status" type="button">
            <span className="clinic-status__dot" aria-hidden="true" />
            <span>
              <strong>Clinic open</strong>
              <small>Mon – Fri, 8 AM – 5:00 PM</small>
            </span>
            <ChevronDown aria-hidden="true" size={17} />
          </button>
          <button
            className="pause-queue-button"
            type="button"
            aria-pressed={queuePaused}
            onClick={() => setQueuePaused((paused) => !paused)}
          >
            {queuePaused ? <Play aria-hidden="true" size={17} fill="currentColor" /> : <Pause aria-hidden="true" size={17} fill="currentColor" />}
            <span>{queuePaused ? 'Resume queue' : 'Pause queue'}</span>
          </button>
        </div>
      </header>

      <section className="queue-overview-grid" aria-label="Queue overview">
        <article className="now-serving-card">
          <p>Now serving</p>
          <strong>{nowServing}</strong>
          <span>
            <Stethoscope aria-hidden="true" size={18} />
            General consultation
          </span>
        </article>

        <article className="queue-controls-card">
          <h2>Queue controls</h2>
          <button
            className="call-next-button"
            type="button"
            onClick={() => setNowServing((reference) => (reference === 'A-014' ? 'A-015' : 'A-014'))}
          >
            <Play aria-hidden="true" size={17} fill="currentColor" />
            <span>Call next</span>
          </button>
          <div className="queue-control-actions">
            <button type="button"><UserRoundCheck aria-hidden="true" size={17} /><span>Mark as arrived</span></button>
            <button type="button"><RotateCcw aria-hidden="true" size={17} /><span>Recall</span></button>
            <button type="button"><Clock3 aria-hidden="true" size={17} /><span>Hold</span></button>
          </div>
        </article>

        <article className="appointments-card">
          <h2><CalendarDays aria-hidden="true" size={18} /> Today's appointments</h2>
          <dl>
            <div><dt>Scheduled</dt><dd>24</dd></div>
            <div><dt>Checked in</dt><dd>18</dd></div>
            <div><dt>Completed</dt><dd>12</dd></div>
          </dl>
        </article>
      </section>

      <section className="queue-lanes-section" aria-labelledby="queue-lanes-heading">
        <div className="queue-lanes-toolbar">
          <div className="queue-tabs" role="tablist" aria-label="Queue views">
            <button className={viewMode === 'lanes' ? 'queue-tab--active' : ''} type="button" role="tab" aria-selected={viewMode === 'lanes'} onClick={() => setViewMode('lanes')}>Queue lanes</button>
            <button className={viewMode === 'all' ? 'queue-tab--active' : ''} type="button" role="tab" aria-selected={viewMode === 'all'} onClick={() => setViewMode('all')}>All queues</button>
          </div>
          <label className="queue-search">
            <Search aria-hidden="true" size={17} />
            <span className="sr-only">Search queue reference</span>
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search queue reference..." />
          </label>
        </div>

        {viewMode === 'lanes' ? <div className="queue-lanes-grid" id="queue-lanes-heading">
          {lanes.map((lane) => {
            const Icon = lane.icon
            return (
              <article className="queue-lane-card" key={lane.title}>
                <header>
                  <span className="queue-lane-card__icon" aria-hidden="true"><Icon size={21} strokeWidth={1.8} /></span>
                  <div>
                    <h2>{lane.title}</h2>
                    <p>{lane.type} · <span>{lane.count} waiting</span></p>
                  </div>
                  <strong>{lane.count}<small>Waiting</small></strong>
                </header>
                <div className="queue-lane-card__rows">
                  {lane.rows.map(([reference, wait]) => (
                    <div className="queue-row" key={reference}>
                      <strong>{reference}</strong>
                      <span><Clock3 aria-hidden="true" size={14} /> ~ {wait}</span>
                      <b>Waiting</b>
                      <button type="button" aria-label={`More actions for ${reference}`}><Ellipsis aria-hidden="true" size={17} /></button>
                    </div>
                  ))}
                </div>
                <button className="view-all-button" type="button" onClick={() => setExpandedLane(lane)}>
                  View all ({lane.count})
                  <span aria-hidden="true">→</span>
                </button>
              </article>
            )
          })}
        </div> : (
          <div className="queue-all-list" id="queue-lanes-heading">
            {visibleQueueRows.length ? visibleQueueRows.map((item) => (
              <article className="queue-all-row" key={item.reference}>
                <strong>{item.reference}</strong>
                <span>{item.lane}</span>
                <b>Waiting</b>
                <small>{item.wait}</small>
              </article>
            )) : <p className="queue-all-empty">No fictional queue entries match this search.</p>}
          </div>
        )}
      </section>
      <Dialog open={Boolean(expandedLane)} onClose={() => setExpandedLane(null)} title={expandedLane ? `${expandedLane.title} — expanded queue preview` : 'Expanded queue preview'}>
        {expandedLane ? (
          <div className="queue-expanded-list">
            {expandedLane.rows.map(([reference, wait]) => (
              <div className="queue-expanded-row" key={reference}>
                <strong>{reference}</strong>
                <span>Fictional patient · Waiting</span>
                <small>~ {wait}</small>
              </div>
            ))}
          </div>
        ) : null}
        <p className="queue-preview-note">Fictional preview entries only. No live queue lookup is performed.</p>
        <div className="dialog__actions"><Button variant="secondary" onClick={() => setExpandedLane(null)}>Close</Button></div>
      </Dialog>
    </div>
  )
}
