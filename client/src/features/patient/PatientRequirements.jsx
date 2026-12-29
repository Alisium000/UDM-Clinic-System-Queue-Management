import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, FileCheck2 } from 'lucide-react'
import { currentAcademicYear, medicalRequirementPreviewStates } from './fixtures.js'

const requirementStatuses = Object.keys(medicalRequirementPreviewStates)

function getStatusClass(status) {
  return status.toLowerCase().replaceAll(' ', '-')
}

export function PatientRequirements() {
  const [status, setStatus] = useState('Pending')
  const statusDetails = medicalRequirementPreviewStates[status]

  return (
    <div className="patient-page patient-requirements">
      <p className="patient-page-intro">
        Students must personally visit the campus clinic and submit their physical medical
        requirements. Online document uploads are not accepted.
      </p>
      <section className="requirements-overview">
        <div className="requirements-overview__copy">
          <div className="requirements-overview__heading">
            <FileCheck2 size={22} aria-hidden="true" />
            <div>
              <h2>Current academic year</h2>
              <p>{currentAcademicYear}</p>
            </div>
          </div>
          <dl className="requirements-details">
            <div>
              <dt>Annual submission status</dt>
              <dd role="status" aria-live="polite">
                <span
                  className={`requirements-status requirements-status--${getStatusClass(status)}`}
                >
                  {status}
                </span>
              </dd>
            </div>
            <div>
              <dt>Submission date</dt>
              <dd>{statusDetails.submittedAt || 'Not submitted in this preview'}</dd>
            </div>
            <div>
              <dt>Verification progress</dt>
              <dd>{statusDetails.verificationProgress}</dd>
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
      </section>

      <section
        className="requirements-instructions"
        aria-labelledby="requirements-instructions-title"
      >
        <div>
          <h2 id="requirements-instructions-title">Annual submission instructions</h2>
          <p>
            Bring the physical medical requirements for this academic year to the campus clinic for
            submission and verification.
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
              Submit the documents in person; online uploads are not accepted.
            </li>
          </ol>
          {status === 'Requires follow-up' ? (
            <p className="requirements-follow-up">
              Visit the campus clinic again and register through the shared clinic QR code to
              receive a new queue number. No online appointment is required.
            </p>
          ) : null}
        </div>
        <Link className="requirements-registration-link" to="/clinic-registration-preview">
          Open shared registration preview <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </section>
      <p className="booking-preview-notice">
        All status and identity details are fictional. This page does not record a real submission.
      </p>
    </div>
  )
}
