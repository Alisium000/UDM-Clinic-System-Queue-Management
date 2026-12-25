import { useState } from 'react'
import { AccountAccessLayout } from '../../layouts/AccountAccessLayout.jsx'
import { Button } from '../../components/ui/Button.jsx'
import { Alert } from '../../components/ui/Alert.jsx'

export function RecoveryPage({ preview = false, previewState }) {
  const [identifier, setIdentifier] = useState('')
  const [error, setError] = useState('')
  const [guidance, setGuidance] = useState(previewState === 'submitted')

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!identifier.trim()) {
      setError('Enter your account identifier.')
      setGuidance(false)
      return
    }
    setError('')
    setGuidance(true)
  }

  return (
    <AccountAccessLayout
      preview={preview}
      backTo="/login"
      backLabel="Back to sign in"
      title="Recover your account"
      description="Recovery procedures are determined by approved university and clinic guidance."
    >
      {guidance ? (
        <Alert tone="information" title="Illustrative recovery guidance">
          This preview shows neutral next steps only. No recovery request was submitted and no reset
          message was sent.
        </Alert>
      ) : null}
      <form className="account-form" onSubmit={handleSubmit} noValidate>
        <div className="account-field">
          <label htmlFor="recoveryIdentifier">Account identifier</label>
          <input
            id="recoveryIdentifier"
            name="accountIdentifier"
            value={identifier}
            onChange={(event) => setIdentifier(event.target.value)}
            autoComplete="username"
            placeholder="University identifier"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'recoveryIdentifier-error' : 'recoveryIdentifier-description'}
          />
          <p className="account-field__description" id="recoveryIdentifier-description">
            If a clinic-managed recovery procedure is unavailable, contact clinic personnel.
          </p>
          {error ? (
            <p className="account-field__error" id="recoveryIdentifier-error" role="alert">
              {error}
            </p>
          ) : null}
        </div>
        <Button className="account-submit" type="submit">
          Review recovery options
        </Button>
      </form>
    </AccountAccessLayout>
  )
}
