import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { ThemeControl } from '../theme/ThemeControl.jsx'
import { OrganicArtwork } from '../components/account/OrganicArtwork.jsx'

export function AccountAccessLayout({
  children,
  title,
  description,
  backTo,
  backLabel,
  preview = false,
}) {
  return (
    <main className="account-access">
      <section className="account-institutional" aria-labelledby="institutional-title">
        <OrganicArtwork />
        <header className="account-institutional__header">
          <Link className="account-brand" to="/" aria-label="UDM Clinic home">
            <span className="account-brand__mark" aria-hidden="true">
              UDM
            </span>
            <span>
              <strong>Universidad de Manila</strong>
              <small>UDM Clinic</small>
            </span>
          </Link>
        </header>
        <div className="account-institutional__copy">
          <p className="account-institutional__label">University clinic access</p>
          <h1 id="institutional-title">
            Better care.
            <span>Closer to campus.</span>
          </h1>
          <p>
            A simpler way to book appointments, track queues and access university clinic services.
          </p>
        </div>
        <footer className="account-institutional__footer">
          <span>UDM Clinic</span>
          <span>University healthcare access</span>
        </footer>
      </section>

      <section className="account-panel" aria-label={title}>
        <div className="account-panel__theme">
          <ThemeControl compact />
        </div>
        <div className="account-panel__inner">
          {backTo ? (
            <Link className="account-back" to={backTo}>
              <ArrowLeft aria-hidden="true" size={17} />
              {backLabel || 'Back'}
            </Link>
          ) : null}
          {preview && import.meta.env.DEV ? (
            <p className="account-preview-label">Development preview</p>
          ) : null}
          <header className="account-form-header">
            <p>UDM Clinic</p>
            <h2>{title}</h2>
            {description ? <p>{description}</p> : null}
          </header>
          {children}
        </div>
      </section>
    </main>
  )
}
