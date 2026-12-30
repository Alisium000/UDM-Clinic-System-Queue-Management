import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AccountAccessLayout } from '../../layouts/AccountAccessLayout.jsx'
import { PasswordField } from '../../components/account/PasswordField.jsx'
import { Button } from '../../components/ui/Button.jsx'
import { Alert } from '../../components/ui/Alert.jsx'
import { demoAccounts, getDemoAccount } from '../../config/demoAccounts.js'
import { useSimulatedSession } from '../../services/useSimulatedSession.js'
import { useAuth } from '../../services/use-auth.js'

function LoginPreviewPage({ preview = true, previewState }) {
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [selectedAccountId, setSelectedAccountId] = useState('')
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const loadingTimer = useRef(null)
  const navigate = useNavigate()
  const { setActiveAccount } = useSimulatedSession()

  useEffect(
    () => () => {
      if (loadingTimer.current) window.clearTimeout(loadingTimer.current)
    },
    [],
  )

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!selectedAccountId) nextErrors.account = 'Choose a placeholder account.'
    if (selectedAccountId && !identifier.trim()) {
      nextErrors.identifier = 'Select an account to populate its identifier.'
    }
    setErrors(nextErrors)
    setMessage('')
    if (Object.keys(nextErrors).length > 0) return

    setLoading(true)
    if (loadingTimer.current) window.clearTimeout(loadingTimer.current)
    loadingTimer.current = window.setTimeout(() => {
      const account = getDemoAccount(selectedAccountId)
      setLoading(false)
      if (!account) {
        setErrors({ account: 'Choose a valid placeholder account.' })
        return
      }
      setActiveAccount(account.id)
      navigate(account.destination)
    }, 700)
  }

  const handleAccountChange = (event) => {
    const accountId = event.target.value
    const account = getDemoAccount(accountId)
    setSelectedAccountId(accountId)
    setIdentifier(account ? account.identifier : '')
    setErrors((current) => ({ ...current, account: undefined, identifier: undefined }))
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
          <label htmlFor="demoAccount">Choose an account</label>
          <select
            id="demoAccount"
            name="demoAccount"
            value={selectedAccountId}
            onChange={handleAccountChange}
            aria-invalid={Boolean(errors.account)}
            aria-describedby={errors.account ? 'demoAccount-error' : 'demoAccount-description'}
          >
            <option value="" disabled>
              Select a placeholder account
            </option>
            {demoAccounts.map((account) => (
              <option key={account.id} value={account.id}>
                {account.name} - {account.accountType}
              </option>
            ))}
          </select>
          <p className="account-field__description" id="demoAccount-description">
            Select a placeholder account to preview its portal.
          </p>
          {errors.account ? (
            <p className="account-field__error" id="demoAccount-error" role="alert">
              {errors.account}
            </p>
          ) : null}
          {selectedAccountId ? (
            <p className="account-field__description">
              Portal:{' '}
              {getDemoAccount(selectedAccountId)?.destination === '/app-preview/patient'
                ? 'Patient Portal'
                : getDemoAccount(selectedAccountId)?.destination === '/app-preview/personnel'
                  ? 'Clinic Personnel Portal'
                  : 'Clinic Administrator Portal'}
            </p>
          ) : null}
        </div>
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
            readOnly={Boolean(selectedAccountId)}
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
          description="Development-only demo: any placeholder value is accepted."
        />
        <Link className="account-forgot" to="/recover">
          Forgot password?
        </Link>
        <Button className="account-submit" type="submit" loading={loading} disabled={loading}>
          Log in
        </Button>
      </form>
      <nav className="account-links" aria-label="Account access">
        <Link to="/activate">Activate account</Link>
        <Link to="/register">Request registration</Link>
      </nav>
    </AccountAccessLayout>
  )
}

const portalOptions = [
  { value: 'PATIENT', label: 'Patient portal' },
  { value: 'CLINIC_PERSONNEL', label: 'Clinic Personnel portal' },
  { value: 'CLINIC_ADMINISTRATOR', label: 'Clinic Administrator portal' },
]

const portalPaths = {
  PATIENT: '/portal/patient',
  CLINIC_PERSONNEL: '/portal/personnel',
  CLINIC_ADMINISTRATOR: '/portal/admin',
}

export function LoginPage({ preview = false, previewState }) {
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { signIn } = useAuth()

  if (preview) {
    return <LoginPreviewPage previewState={previewState} />
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const user = await signIn({ identifier, password, role })
      navigate(portalPaths[user.activeRole], { replace: true })
    } catch (requestError) {
      setError(requestError.message || 'Sign-in failed. Check your details and try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AccountAccessLayout
      title="Sign in"
      description="Use your UDM Clinic account to continue to an authorized portal."
    >
      {previewState ? (
        <Alert tone="critical" title="Preview state">
          No account was checked.
        </Alert>
      ) : null}
      {error ? (
        <Alert tone="critical" title="Unable to sign in">
          {error}
        </Alert>
      ) : null}
      <form className="account-form" onSubmit={handleSubmit}>
        <div className="account-field">
          <label htmlFor="portalRole">Choose a portal</label>
          <select
            id="portalRole"
            name="role"
            value={role}
            onChange={(event) => setRole(event.target.value)}
            required
            autoComplete="off"
          >
            <option value="" disabled>
              Select your authorized portal
            </option>
            {portalOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <div className="account-field">
          <label htmlFor="accountIdentifier">Account identifier</label>
          <input
            id="accountIdentifier"
            name="identifier"
            type="text"
            value={identifier}
            onChange={(event) => setIdentifier(event.target.value)}
            autoComplete="username"
            maxLength={200}
            required
          />
        </div>
        <PasswordField
          id="loginPassword"
          label="Password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          description="Your password is checked securely by the clinic server."
        />
        <Button className="account-submit" type="submit" loading={loading} disabled={loading}>
          Sign in
        </Button>
      </form>
    </AccountAccessLayout>
  )
}
