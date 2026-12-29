import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, QrCode, Users } from 'lucide-react'
import { Button } from '../../components/ui/Button.jsx'
import { FormField } from '../../components/ui/FormField.jsx'
import { ThemeControl } from '../../theme/ThemeControl.jsx'
import { ExistingStudentQrPreview } from './PatientRequirements.jsx'
import { onsiteRegistrationPreview, patient } from './fixtures.js'

export function OnsiteRegistrationPreview() {
  const [category, setCategory] = useState('student')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="onsite-registration-shell">
      <header className="onsite-registration-header">
        <Link className="onsite-registration-brand" to="/">
          <span aria-hidden="true">UDM</span>
          <span>
            <strong>UDM Clinic</strong>
            <small>Shared on-site registration preview</small>
          </span>
        </Link>
        <ThemeControl compact />
      </header>
      <main className="onsite-registration-main">
        <div className="onsite-registration-heading">
          <h1>Clinic on-site registration</h1>
          <p>
            Students and non-student admission applicants use the same on-site clinic queue.
            Applicants do not need a portal account to take part in the in-person process.
          </p>
        </div>

        <section
          className="onsite-registration-guidance"
          aria-label="On-site registration information"
        >
          <div>
            <QrCode size={21} aria-hidden="true" />
            <p>
              Students present their existing student QR at the clinic. This preview cannot scan or
              replace a QR code.
            </p>
          </div>
          <div>
            <Users size={21} aria-hidden="true" />
            <p>
              Clinic personnel help admission applicants register on site. Both categories share the
              UDM-C queue format.
            </p>
          </div>
        </section>

        {submitted ? (
          <section className="onsite-registration-result" role="status" aria-live="polite">
            <CheckCircle2 size={26} aria-hidden="true" />
            <div>
              <p>Fictional shared on-site queue reference</p>
              <strong>{onsiteRegistrationPreview.reference}</strong>
              <p>
                Fixed sample for a{' '}
                {category === 'student' ? 'student' : 'non-student admission applicant'}. No
                registration was submitted, saved, or assigned.
              </p>
            </div>
            <Button variant="secondary" onClick={() => setSubmitted(false)}>
              Return to preview form
            </Button>
          </section>
        ) : (
          <form className="onsite-registration-form" onSubmit={handleSubmit}>
            <fieldset className="onsite-category-selector">
              <legend>Visitor category</legend>
              <label className={category === 'student' ? 'is-selected' : ''}>
                <input
                  type="radio"
                  name="visitor-category"
                  value="student"
                  checked={category === 'student'}
                  onChange={() => setCategory('student')}
                />
                <span>UDM student</span>
              </label>
              <label className={category === 'applicant' ? 'is-selected' : ''}>
                <input
                  type="radio"
                  name="visitor-category"
                  value="applicant"
                  checked={category === 'applicant'}
                  onChange={() => setCategory('applicant')}
                />
                <span>Non-student admission applicant</span>
              </label>
            </fieldset>

            <FormField
              label="Visitor name"
              htmlFor="onsite-visitor-name"
              description="Use a fictional name only. This demonstration does not process real personal information."
            >
              <input
                id="onsite-visitor-name"
                name="visitorName"
                autoComplete="off"
                placeholder="Alex Sample"
                required
              />
            </FormField>
            {category === 'student' ? (
              <div className="onsite-existing-qr">
                <ExistingStudentQrPreview />
                <span>
                  <strong>Existing student QR · {patient.qrReference}</strong>
                  <small>Fictional, non-scannable illustration. No new QR code is issued.</small>
                </span>
              </div>
            ) : (
              <FormField
                label="Admission application reference (optional)"
                htmlFor="onsite-applicant-reference"
                description="An applicant can use the on-site registration process without a portal account."
              >
                <input
                  id="onsite-applicant-reference"
                  name="applicantReference"
                  autoComplete="off"
                  placeholder="APP-0001"
                />
              </FormField>
            )}

            <p className="onsite-registration-disclaimer">
              Preview only. Nothing is stored or sent, and this form does not create an appointment,
              queue entry, or real UDM-C number.
            </p>
            <Button type="submit">Show shared queue preview</Button>
          </form>
        )}
      </main>
    </div>
  )
}
