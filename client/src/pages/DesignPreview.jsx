import { Button } from '../components/ui/Button.jsx'
import { StatusIndicator } from '../components/ui/StatusIndicator.jsx'
import { ThemeControl } from '../theme/ThemeControl.jsx'

const palette = [
  ['Forest', '#123D2C', 'forest'],
  ['Deep forest', '#0B291E', 'deep-forest'],
  ['Emerald', '#287A56', 'emerald'],
  ['Soft sage', '#DCE9DF', 'soft-sage'],
  ['Muted gold', '#C4A66A', 'muted-gold'],
  ['Main background', '#F7F8F4', 'background'],
]

const statusRows = [
  { queue: 'A-001', patient: 'Sample Patient', status: 'Waiting', tone: 'waiting' },
  { queue: 'A-002', patient: 'Sample Patient', status: 'In consultation', tone: 'information' },
  { queue: 'A-003', patient: 'Sample Patient', status: 'Completed', tone: 'success' },
]

export function DesignPreview() {
  return (
    <main className="preview">
      <header className="preview__header">
        <div>
          <p className="preview__eyebrow">Development preview</p>
          <h1>Visual foundation</h1>
        </div>
        <ThemeControl />
      </header>

      <div className="preview__grid">
        <section className="preview-panel" aria-labelledby="palette-title">
          <h2 id="palette-title">Brand palette</h2>
          <div className="palette-grid">
            {palette.map(([name, value, key]) => (
              <div className="palette-item" key={key}>
                <span className="palette-item__swatch" data-swatch={key} aria-hidden="true" />
                <span>
                  <strong>{name}</strong>
                  <code>{value}</code>
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="preview-panel" aria-labelledby="type-title">
          <h2 id="type-title">Typography</h2>
          <p className="type-display">Display heading</p>
          <p className="type-page">Page heading</p>
          <p className="type-section">Section heading</p>
          <p className="type-body">
            Inter provides clear body text for forms, navigation, tables and operational interfaces.
          </p>
          <p className="type-caption">Caption · Queue 14 · 08:30 AM</p>
        </section>

        <section className="preview-panel" aria-labelledby="controls-title">
          <h2 id="controls-title">Controls</h2>
          <div className="preview-actions">
            <Button>Primary action</Button>
            <Button variant="secondary">Secondary action</Button>
            <Button variant="quiet">Quiet action</Button>
          </div>
          <label className="field">
            <span>Example field</span>
            <input type="text" placeholder="Enter information" />
          </label>
          <label className="field">
            <span>Example select</span>
            <select defaultValue="waiting">
              <option value="waiting">Waiting</option>
              <option value="consultation">In consultation</option>
            </select>
          </label>
        </section>

        <section className="preview-panel" aria-labelledby="states-title">
          <h2 id="states-title">Status and states</h2>
          <div className="status-list">
            <StatusIndicator tone="success">Success</StatusIndicator>
            <StatusIndicator tone="warning">Waiting</StatusIndicator>
            <StatusIndicator tone="information">Information</StatusIndicator>
            <StatusIndicator tone="critical">Critical</StatusIndicator>
            <StatusIndicator tone="neutral">Neutral</StatusIndicator>
          </div>
          <div className="state-grid">
            <div className="state-example" aria-busy="true">
              <span className="skeleton skeleton--short" />
              <span className="skeleton" />
            </div>
            <div className="state-example">
              <strong>No records</strong>
              <span>There is nothing to display.</span>
            </div>
            <div className="state-example state-example--error">
              <strong>Unable to load</strong>
              <span>Try the request again.</span>
            </div>
          </div>
        </section>

        <section className="preview-panel preview-panel--wide" aria-labelledby="table-title">
          <h2 id="table-title">Table and numeric presentation</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th scope="col">Queue</th>
                  <th scope="col">Patient</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                {statusRows.map((row) => (
                  <tr key={row.queue}>
                    <td className="numeric">{row.queue}</td>
                    <td>{row.patient}</td>
                    <td>
                      <StatusIndicator tone={row.tone}>{row.status}</StatusIndicator>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  )
}
