import { useState } from 'react'
import { Copy, ExternalLink, QrCode } from 'lucide-react'
import { Button } from '../../components/ui/Button.jsx'

export function PersonnelQrRegistration() {
  const registrationUrl = `${window.location.origin}/clinic-registration-preview`
  const [copyStatus, setCopyStatus] = useState('')

  async function copyUrl() {
    try {
      await navigator.clipboard.writeText(registrationUrl)
      setCopyStatus('Registration URL copied.')
    } catch {
      setCopyStatus('Copy is unavailable in this browser preview.')
    }
  }

  return (
    <div className="personnel-page personnel-qr-registration">
      <section className="personnel-panel personnel-qr-registration__main">
        <div className="personnel-qr-registration__code" aria-label="Fictional shared clinic QR placeholder">
          <QrCode size={92} strokeWidth={1.4} aria-hidden="true" />
          <span>Development preview</span>
        </div>
        <div>
          <p className="personnel-panel__label">Shared clinic entrypoint</p>
          <h2>One QR for all physical registrations</h2>
          <p>
            This fictional placeholder points visitors to the public clinic registration form.
            UDM students and non-student admission applicants share the same UDM-C sequence.
          </p>
          <dl className="personnel-detail-list">
            <div><dt>Destination</dt><dd>/clinic-registration-preview</dd></div>
            <div><dt>Queue format</dt><dd>UDM-C-001, UDM-C-002, UDM-C-003</dd></div>
            <div><dt>References</dt><dd>STU remains separate from physical queues</dd></div>
          </dl>
          <div className="personnel-qr-registration__actions">
            <Button variant="secondary" onClick={copyUrl}><Copy size={16} /> Copy URL</Button>
            <a className="button" href="/clinic-registration-preview" target="_blank" rel="noreferrer">
              <ExternalLink size={16} /> Open registration preview
            </a>
          </div>
          {copyStatus ? <p className="personnel-copy-status" role="status">{copyStatus}</p> : null}
        </div>
      </section>
      <aside className="personnel-panel personnel-qr-registration__note">
        <strong>Preview only</strong>
        <p>No real QR is generated and no patient or queue data is transmitted or stored.</p>
      </aside>
    </div>
  )
}
