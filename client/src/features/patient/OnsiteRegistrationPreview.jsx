import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, QrCode, Users } from 'lucide-react'
import { Button } from '../../components/ui/Button.jsx'
import { FormField } from '../../components/ui/FormField.jsx'
import { ThemeControl } from '../../theme/ThemeControl.jsx'
import { onsiteRegistrationSequenceExamples } from './fixtures.js'

export function OnsiteRegistrationPreview() {
  const [category, setCategory] = useState('student')
  const [nextQueueNumber, setNextQueueNumber] = useState(1)
  const [registration, setRegistration] = useState(null)

  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const queueNumber = `UDM-C-${String(nextQueueNumber).padStart(3, '0')}`

    setRegistration({
      category,
      visitorName: formData.get('visitorName'),
      visitPurpose: formData.get('visitPurpose'),
      queueNumber,
    })
    setNextQueueNumber((current) => current + 1)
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
            The shared clinic QR code opens this public registration form. UDM students and
            non-student admission applicants register here for each physical visit, including
            follow-ups. Applicants do not need a portal account.
          </p>
        </div>

        <section
          className="onsite-registration-guidance"
          aria-label="On-site registration information"
        >
          <div>
            <QrCode size={21} aria-hidden="true" />
            <p>
              The QR code is shared at the campus clinic; it is not an individual student code.
              Submitting this form previews a new physical-visit registration.
            </p>
          </div>
          <div>
            <Users size={21} aria-hidden="true" />
            <p>
              Both visitor categories share the daily sequence:{' '}
              <strong>{onsiteRegistrationSequenceExamples.join(', ')}</strong>. It resets each
              clinic day.
            </p>
          </div>
        </section>

        {registration ? (
          <section className="onsite-registration-result" role="status" aria-live="polite">
            <CheckCircle2 size={26} aria-hidden="true" />
            <div>
              <p>Preview queue number</p>
              <strong>{registration.queueNumber}</strong>
              <p>
                {registration.visitorName} ·{' '}
                {registration.category === 'student'
                  ? 'UDM student'
                  : 'non-student admission applicant'}{' '}
                · {registration.visitPurpose}
              </p>
              <p>Each physical visit, including a follow-up, requires a new registration.</p>
              <p>
                Simulation only. This in-memory preview did not create or save a real queue entry.
              </p>
            </div>
            <Button variant="secondary" onClick={() => setRegistration(null)}>
              Register another visit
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
              <FormField
                label="Student number"
                htmlFor="onsite-student-number"
                description="Use a fictional student number for this preview."
              >
                <input
                  id="onsite-student-number"
                  name="studentNumber"
                  autoComplete="off"
                  placeholder="2024-0001"
                  required
                />
              </FormField>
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
            <FormField
              label="Visit purpose"
              htmlFor="onsite-visit-purpose"
              description="Use a short fictional reason for this physical visit."
            >
              <input
                id="onsite-visit-purpose"
                name="visitPurpose"
                autoComplete="off"
                placeholder="Medical requirements submission"
                required
              />
            </FormField>

            <Button type="submit">Preview queue number</Button>
          </form>
        )}
        <p className="onsite-registration-disclaimer">
          Simulation only. The preview starts at UDM-C-001 on page load and increments in memory. No
          real queue record is created or persisted, and this preview does not provide concurrency
          protection.
        </p>
      </main>
    </div>
  )
}
