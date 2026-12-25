import { useState } from 'react'
import { AccountAccessLayout } from '../../layouts/AccountAccessLayout.jsx'
import { Button } from '../../components/ui/Button.jsx'
import { Alert } from '../../components/ui/Alert.jsx'

export function RegistrationPage({ preview = false, previewState }) {
  const [submittedIdentity, setSubmittedIdentity] = useState('')
  const [displayName, setDisplayName] = useState('')
  const [category, setCategory] = useState('')
  const [errors, setErrors] = useState({})
  const [pending, setPending] = useState(Boolean(preview && previewState === 'pending'))
  const [frontendOnly, setFrontendOnly] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!submittedIdentity.trim()) nextErrors.identity = 'Enter your university identifier.'
    if (!displayName.trim())
      nextErrors.name = 'Enter your name as it appears in university records.'
    if (!category) nextErrors.category = 'Select a patient category.'
    setErrors(nextErrors)
    setPending(false)
    if (Object.keys(nextErrors).length === 0) setFrontendOnly(true)
    else setFrontendOnly(false)
  }

  return (
    <AccountAccessLayout
      preview={preview}
      backTo="/login"
      backLabel="Back to sign in"
      title="Request registration"
      description="For university members whose identity is not already in the clinic directory."
    >
      {pending ? (
        <Alert tone="warning" title="Illustrative pending review">
          This fictional request would be reviewed without an identity-document upload.
        </Alert>
      ) : null}
      {frontendOnly ? (
        <Alert tone="information" title="Frontend preview only">
          This presentation does not submit or create a registration request.
        </Alert>
      ) : null}
      <form className="account-form" onSubmit={handleSubmit} noValidate>
        <div className="account-field">
          <label htmlFor="submittedIdentity">University identifier</label>
          <input
            id="submittedIdentity"
            name="submittedIdentity"
            value={submittedIdentity}
            onChange={(event) => setSubmittedIdentity(event.target.value)}
            autoComplete="username"
            placeholder="Student, faculty or employee ID"
            aria-invalid={Boolean(errors.identity)}
          />
          {errors.identity ? (
            <p className="account-field__error" role="alert">
              {errors.identity}
            </p>
          ) : null}
        </div>
        <div className="account-field">
          <label htmlFor="displayName">Full name</label>
          <input
            id="displayName"
            name="displayName"
            value={displayName}
            onChange={(event) => setDisplayName(event.target.value)}
            autoComplete="name"
            placeholder="Name on university records"
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name ? (
            <p className="account-field__error" role="alert">
              {errors.name}
            </p>
          ) : null}
        </div>
        <div className="account-field">
          <label htmlFor="patientCategory">Patient category</label>
          <select
            id="patientCategory"
            name="patientCategory"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            aria-invalid={Boolean(errors.category)}
          >
            <option value="">Select category</option>
            <option value="student">Student</option>
            <option value="faculty">Faculty</option>
            <option value="employee">University employee</option>
          </select>
          {errors.category ? (
            <p className="account-field__error" role="alert">
              {errors.category}
            </p>
          ) : null}
        </div>
        <Button className="account-submit" type="submit">
          Submit review request
        </Button>
      </form>
    </AccountAccessLayout>
  )
}
