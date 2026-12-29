import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, FileCheck2, QrCode } from 'lucide-react'
import { patient, medicalRequirementPreviewStates } from './fixtures.js'

const requirementStatuses = Object.keys(medicalRequirementPreviewStates)

export function ExistingStudentQrPreview() {
  return (
    <svg
      className="patient-qr-symbol"
      viewBox="0 0 21 21"
      role="img"
      aria-label="Fictional, non-scannable illustration of the student's existing QR code"
    >
      <rect width="21" height="21" fill="white" />
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M1 1h7v7H1zm2 2v3h3V3zm10-2h7v7h-7zm2 2v3h3V3zM1 13h7v7H1zm2 2v3h3v-3zm7-14h2v2h-2zm0 4h2v2h-2zm-1 3h3v2H9zm4 1h2v3h-2zm3-1h2v2h-2zm3 1h2v3h-2zm-9 4h2v2h-2zm3 1h2v2h-2zm3 1h2v2h-2zm-6 2h2v2h-2zm6 1h2v2h-2z"
        clipRule="evenodd"
      />
    </svg>
  )
}

function getStatusClass(status) {
  return status.toLowerCase().replaceAll(' ', '-')
}

export function PatientRequirements() {
  const [status, setStatus] = useState('Pending')
  const statusDetails = medicalRequirementPreviewStates[status]

  return (
    <div className="patient-page patient-requirements">
      <p className="patient-page-intro">
        Medical requirements are submitted in person at the campus clinic each academic year. Online
        document uploads are not part of this process.
      </p>
      <section className="requirements-overview">
        <div className="requirements-overview__copy">
          <div className="requirements-overview__heading">
            <FileCheck2 size={22} aria-hidden="true" />
            <div>
              <h2>Current academic year</h2>
              <p>Annual physical submission</p>
            </div>
          </div>
          <p className="requirements-status-copy" role="status" aria-live="polite">
            <span className={`requirements-status requirements-status--${getStatusClass(status)}`}>
              {status}
            </span>
            <span>{statusDetails.description}</span>
          </p>
          <dl className="requirements-details">
            <div>
              <dt>Submission date</dt>
              <dd>{statusDetails.submittedAt || 'Not submitted in this preview'}</dd>
            </div>
            <div>
              <dt>Submission method</dt>
              <dd>Bring physical documents to the campus clinic</dd>
            </div>
          </dl>
          {import.meta.env.DEV ? (
            <label className="requirements-preview-state" htmlFor="requirements-preview-state">
              Fictional status preview
              <select
                id="requirements-preview-state"
                value={status}
                onChange={(event) => setStatus(event.target.value)}
              >
                {requirementStatuses.map((value) => (
                  <option key={value}>{value}</option>
                ))}
              </select>
            </label>
          ) : null}
        </div>
        <div className="requirements-qr-panel">
          <div className="requirements-qr-panel__title">
            <QrCode size={18} aria-hidden="true" />
            <h3>Existing patient QR</h3>
          </div>
          <ExistingStudentQrPreview />
          <p>{patient.qrReference}</p>
          <small>
            Fictional preview only. The same student QR is used for later academic-year visits.
          </small>
        </div>
      </section>

      <section
        className="requirements-instructions"
        aria-labelledby="requirements-instructions-title"
      >
        <div>
          <h2 id="requirements-instructions-title">Bring your documents in person</h2>
          <p>
            Visit the campus clinic with the physical documents requested for your submission.
            Clinic personnel receive and verify them there.
          </p>
          <ol>
            <li>
              <span>
                <Check size={15} aria-hidden="true" />
              </span>
              Bring the required physical documents.
            </li>
            <li>
              <span>
                <Check size={15} aria-hidden="true" />
              </span>
              Show your existing patient QR at the clinic.
            </li>
            <li>
              <span>
                <Check size={15} aria-hidden="true" />
              </span>
              Join the shared on-site queue for submission.
            </li>
          </ol>
          <p className="requirements-follow-up">
            Follow-up submissions use the same QR and on-site process. No new student identity or
            annual QR code is created by this preview.
          </p>
        </div>
        <Link className="requirements-registration-link" to="/clinic-registration-preview">
          Open shared clinic registration preview <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </section>
      <p className="booking-preview-notice">
        All status and identity details are fictional. This page does not record a real submission.
      </p>
    </div>
  )
}
