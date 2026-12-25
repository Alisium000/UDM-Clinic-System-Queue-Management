import { useState } from 'react'
import { AccountAccessLayout } from '../../layouts/AccountAccessLayout.jsx'
import { PasswordField } from '../../components/account/PasswordField.jsx'
import { Button } from '../../components/ui/Button.jsx'
import { Alert } from '../../components/ui/Alert.jsx'

export function ActivationPage({ preview = false, previewState }) {
  const [identifier, setIdentifier] = useState('')
  const [code, setCode] = useState('')
  const [password, setPassword] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [errors, setErrors] = useState({})
  const [complete, setComplete] = useState(false)

  const previewMessages = {
    invalid: ['critical', 'Invalid activation code', 'This fictional code could not be matched.'],
    expired: [
      'warning',
      'Activation code expired',
      'Request a newly issued fictional activation code.',
    ],
    password: [
      'critical',
      'Password requirements',
      'Use at least 12 characters with a mix of letters and numbers.',
    ],
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!identifier.trim()) nextErrors.identifier = 'Enter your account identifier.'
    if (!code.trim()) nextErrors.code = 'Enter the activation code.'
    if (password.length < 12) nextErrors.password = 'Use at least 12 characters.'
    if (confirmation !== password) nextErrors.confirmation = 'Passwords do not match.'
    setErrors(nextErrors)
    setComplete(false)
    if (Object.keys(nextErrors).length === 0) setComplete(true)
  }

  const previewMessage = previewMessages[previewState]

  return (
    <AccountAccessLayout
      preview={preview}
      backTo="/login"
      backLabel="Back to sign in"
      title="Activate your account"
      description="For users already listed in an approved university directory."
    >
      {previewMessage ? (
        <Alert tone={previewMessage[0]} title={previewMessage[1]}>
          {previewMessage[2]}
        </Alert>
      ) : null}
      {complete ? (
        <Alert tone="success" title="Illustrative activation complete">
          This confirms the preview state only. No account was created or changed.
        </Alert>
      ) : null}
      <form className="account-form" onSubmit={handleSubmit} noValidate>
        <div className="account-field">
          <label htmlFor="activationIdentifier">Account identifier</label>
          <input
            id="activationIdentifier"
            name="accountIdentifier"
            value={identifier}
            onChange={(event) => setIdentifier(event.target.value)}
            autoComplete="username"
            placeholder="University identifier"
            aria-invalid={Boolean(errors.identifier)}
            aria-describedby={errors.identifier ? 'activationIdentifier-error' : undefined}
          />
          {errors.identifier ? (
            <p className="account-field__error" id="activationIdentifier-error" role="alert">
              {errors.identifier}
            </p>
          ) : null}
        </div>
        <div className="account-field">
          <label htmlFor="activationCode">Activation code</label>
          <input
            id="activationCode"
            name="activationCode"
            value={code}
            onChange={(event) => setCode(event.target.value)}
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            placeholder="Enter activation code"
            aria-invalid={Boolean(errors.code)}
            aria-describedby={errors.code ? 'activationCode-error' : undefined}
          />
          {errors.code ? (
            <p className="account-field__error" id="activationCode-error" role="alert">
              {errors.code}
            </p>
          ) : null}
        </div>
        <PasswordField
          id="newPassword"
          label="Create password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          error={errors.password}
          autoComplete="new-password"
          placeholder="At least 12 characters"
        />
        <PasswordField
          id="confirmPassword"
          label="Confirm password"
          value={confirmation}
          onChange={(event) => setConfirmation(event.target.value)}
          error={errors.confirmation}
          autoComplete="new-password"
          placeholder="Repeat password"
        />
        <Button className="account-submit" type="submit">
          Activate account
        </Button>
      </form>
    </AccountAccessLayout>
  )
}
