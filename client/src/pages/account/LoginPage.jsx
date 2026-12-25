import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AccountAccessLayout } from '../../layouts/AccountAccessLayout.jsx'
import { PasswordField } from '../../components/account/PasswordField.jsx'
import { Button } from '../../components/ui/Button.jsx'
import { Alert } from '../../components/ui/Alert.jsx'

export function LoginPage({ preview = false, previewState }) {
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const loadingTimer = useRef(null)

  useEffect(
    () => () => {
      if (loadingTimer.current) window.clearTimeout(loadingTimer.current)
    },
    [],
  )

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!identifier.trim()) nextErrors.identifier = 'Enter your account identifier.'
    if (!password) nextErrors.password = 'Enter your password.'
    setErrors(nextErrors)
    setMessage('')
    if (Object.keys(nextErrors).length > 0) return

    setLoading(true)
    if (loadingTimer.current) window.clearTimeout(loadingTimer.current)
    loadingTimer.current = window.setTimeout(() => {
      setLoading(false)
      setMessage('Sign-in is unavailable in this frontend preview.')
    }, 700)
  }

  return (
    <AccountAccessLayout
      preview={preview}
      title="Sign in"
      description="Use your UDM Clinic account."
    >
      {previewState ? (
        <Alert tone={previewState === 'invalid' ? 'critical' : 'information'} title="Preview state">
          This is an illustrative account-status presentation. No account was checked.
        </Alert>
      ) : null}
      {message ? (
        <Alert tone="information" title="Frontend preview">
          {message}
        </Alert>
      ) : null}
      <form className="account-form" onSubmit={handleSubmit} noValidate>
        <div className="account-field">
          <label htmlFor="accountIdentifier">Account identifier</label>
          <input
            id="accountIdentifier"
            name="accountIdentifier"
            type="text"
            value={identifier}
            onChange={(event) => setIdentifier(event.target.value)}
            autoComplete="username"
            placeholder="University identifier"
            aria-invalid={Boolean(errors.identifier)}
            aria-describedby={errors.identifier ? 'accountIdentifier-error' : undefined}
          />
          {errors.identifier ? (
            <p className="account-field__error" id="accountIdentifier-error" role="alert">
              {errors.identifier}
            </p>
          ) : null}
        </div>
        <PasswordField
          id="loginPassword"
          label="Password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          error={errors.password}
        />
        <Link className="account-forgot" to="/recover">
          Forgot password?
        </Link>
        <Button className="account-submit" type="submit" loading={loading} disabled={loading}>
          Sign in
        </Button>
      </form>
      <nav className="account-links" aria-label="Account access">
        <Link to="/activate">Activate account</Link>
        <Link to="/register">Request registration</Link>
      </nav>
    </AccountAccessLayout>
  )
}
