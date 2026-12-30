import { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { Alert } from '../components/ui/Alert.jsx'
import { Button } from '../components/ui/Button.jsx'
import { useAuth } from '../services/use-auth.js'
import { apiRequest } from '../services/api.js'

const rolePaths = {
  PATIENT: '/portal/patient',
  CLINIC_PERSONNEL: '/portal/personnel',
  CLINIC_ADMINISTRATOR: '/portal/admin',
}
const roleTitles = {
  PATIENT: 'Patient portal',
  CLINIC_PERSONNEL: 'Clinic Personnel workspace',
  CLINIC_ADMINISTRATOR: 'Clinic Administrator workspace',
}
const patientCategories = [
  ['STUDENT', 'Student'],
  ['ADMISSION_APPLICANT', 'Admission applicant'],
  ['FACULTY', 'Faculty'],
  ['UNIVERSITY_EMPLOYEE', 'University employee'],
]
const identityCategories = ['STUDENT', 'FACULTY', 'UNIVERSITY_EMPLOYEE']

function formatName(patient) {
  return [patient.firstName, patient.middleName, patient.lastName, patient.suffix]
    .filter(Boolean)
    .join(' ')
}

function activeCategories(patient) {
  return (patient.categoryAssignments || [])
    .filter((assignment) => assignment.active)
    .map((assignment) => assignment.category)
}

function PortalHeader({ user, onSignOut, signingOut }) {
  return (
    <header className="authenticated-portal__header">
      <Link className="authenticated-portal__brand" to={rolePaths[user.activeRole]}>
        <span className="account-brand__mark" aria-hidden="true">
          UDM
        </span>
        <span>
          <strong>UDM Clinic</strong>
          <small>{roleTitles[user.activeRole]}</small>
        </span>
      </Link>
      <div className="authenticated-portal__account">
        <span>{user.displayName}</span>
        <Button variant="secondary" onClick={onSignOut} loading={signingOut}>
          Sign out
        </Button>
      </div>
    </header>
  )
}

function usePatientRecord(refreshSession) {
  const [result, setResult] = useState({ status: 'loading', patient: null, error: '' })

  useEffect(() => {
    const controller = new AbortController()
    apiRequest('/api/patients/me', { signal: controller.signal })
      .then(({ patient }) => setResult({ status: 'ready', patient, error: '' }))
      .catch((error) => {
        if (error.name === 'AbortError') return
        if (error.status === 401) {
          refreshSession()
          return
        }
        setResult({
          status: error.code === 'PATIENT_NOT_LINKED' ? 'empty' : 'error',
          patient: null,
          error: error.message || 'Unable to load your Patient record.',
        })
      })
    return () => controller.abort()
  }, [refreshSession])

  return result
}

function PatientPortal() {
  const { refreshSession } = useAuth()
  const { patient, status, error } = usePatientRecord(refreshSession)

  return (
    <section className="authenticated-portal__content" aria-labelledby="portal-title">
      <header className="authenticated-portal__intro">
        <h1 id="portal-title">Your Patient record</h1>
        <span>Only information linked to your signed-in account is shown here.</span>
      </header>
      {status === 'loading' ? <p role="status">Loading your Patient record…</p> : null}
      {status === 'error' ? <Alert tone="critical" title="Record unavailable">{error}</Alert> : null}
      {status === 'empty' ? (
        <section className="authenticated-record">
          <h2>No Patient record is linked</h2>
          <p>
            Your account is signed in, but a clinic staff member has not linked a Patient record to
            it. No matching was performed.
          </p>
        </section>
      ) : null}
      {patient ? (
        <section className="authenticated-record" aria-labelledby="patient-name">
          <div className="authenticated-record__heading">
            <div>
              <h2 id="patient-name">{formatName(patient)}</h2>
              <p>
                {activeCategories(patient).length
                  ? activeCategories(patient)
                      .map(
                        (category) =>
                          patientCategories.find(([value]) => value === category)?.[1] || category,
                      )
                      .join(' · ')
                  : 'No active category'}
              </p>
            </div>
          </div>
          <dl className="authenticated-record__facts">
            <div>
              <dt>Date of birth</dt>
              <dd>{patient.dateOfBirth}</dd>
            </div>
            <div>
              <dt>Sex</dt>
              <dd>{patient.sex}</dd>
            </div>
            <div>
              <dt>Mobile number</dt>
              <dd>{patient.mobileNumber}</dd>
            </div>
            <div>
              <dt>Email address</dt>
              <dd>{patient.emailAddress || 'Not provided'}</dd>
            </div>
          </dl>
        </section>
      ) : null}
    </section>
  )
}

const emptyPatientForm = {
  firstName: '',
  middleName: '',
  lastName: '',
  suffix: '',
  dateOfBirth: '',
  sex: '',
  mobileNumber: '',
  emailAddress: '',
  category: 'STUDENT',
  universityIdentifier: '',
}

function PatientCreateForm({ onCreated }) {
  const [form, setForm] = useState(emptyPatientForm)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const update = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  const submit = async (event) => {
    event.preventDefault()
    setSaving(true)
    setError('')
    const identityCategory = {
      STUDENT: 'STUDENT',
      FACULTY: 'FACULTY',
      UNIVERSITY_EMPLOYEE: 'UNIVERSITY_EMPLOYEE',
    }[form.category]

    try {
      await apiRequest('/api/patients', {
        method: 'POST',
        body: {
          firstName: form.firstName,
          middleName: form.middleName || null,
          lastName: form.lastName,
          suffix: form.suffix || null,
          dateOfBirth: form.dateOfBirth,
          sex: form.sex,
          mobileNumber: form.mobileNumber,
          emailAddress: form.emailAddress || null,
          category: form.category,
          universityIdentity: form.universityIdentifier
            ? { category: identityCategory, identifier: form.universityIdentifier }
            : undefined,
        },
      })
      setForm(emptyPatientForm)
      await onCreated()
    } catch (requestError) {
      setError(requestError.message || 'Patient record could not be created.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <details className="authenticated-record">
      <summary className="authenticated-record__disclosure">Register a Patient</summary>
      <form className="authenticated-patient-form" onSubmit={submit}>
        {error ? <Alert tone="critical" title="Unable to register Patient">{error}</Alert> : null}
        <label>
          First name
          <input name="firstName" value={form.firstName} onChange={update} maxLength={120} required />
        </label>
        <label>
          Middle name
          <input name="middleName" value={form.middleName} onChange={update} maxLength={120} />
        </label>
        <label>
          Last name
          <input name="lastName" value={form.lastName} onChange={update} maxLength={120} required />
        </label>
        <label>
          Suffix
          <input name="suffix" value={form.suffix} onChange={update} maxLength={120} />
        </label>
        <label>
          Date of birth
          <input
            name="dateOfBirth"
            type="date"
            value={form.dateOfBirth}
            onChange={update}
            required
          />
        </label>
        <label>
          Sex
          <select name="sex" value={form.sex} onChange={update} required>
            <option value="" disabled>
              Choose one
            </option>
            <option value="FEMALE">Female</option>
            <option value="MALE">Male</option>
          </select>
        </label>
        <label>
          Mobile number
          <input
            name="mobileNumber"
            type="tel"
            value={form.mobileNumber}
            onChange={update}
            maxLength={80}
            required
          />
        </label>
        <label>
          Email address <span>(optional)</span>
          <input
            name="emailAddress"
            type="text"
            inputMode="email"
            value={form.emailAddress}
            onChange={update}
            maxLength={254}
          />
        </label>
        <label>
          Patient category
          <select name="category" value={form.category} onChange={update} required>
            {patientCategories.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        {identityCategories.includes(form.category) ? (
          <label>
            University identifier <span>(optional, not verified)</span>
            <input
              name="universityIdentifier"
              value={form.universityIdentifier}
              onChange={update}
              maxLength={200}
            />
          </label>
        ) : null}
        <div className="authenticated-patient-form__actions">
          <Button type="submit" loading={saving} disabled={saving}>
            Create Patient record
          </Button>
        </div>
      </form>
    </details>
  )
}

function PatientDetails({ patient, permissions, onUpdated }) {
  const { refreshSession } = useAuth()
  const [record, setRecord] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [open, setOpen] = useState(false)
  const [categories, setCategories] = useState([])
  const [newIdentity, setNewIdentity] = useState({ category: 'STUDENT', identifier: '' })
  const [accountId, setAccountId] = useState('')
  const [replacementValues, setReplacementValues] = useState({})
  const [reversalReasons, setReversalReasons] = useState({})

  const loadDetails = async () => {
    setLoading(true)
    setError('')
    try {
      const result = await apiRequest(`/api/patients/${patient.patientId}`)
      setRecord(result.patient)
      setCategories(activeCategories(result.patient))
      const permittedIdentityCategories = activeCategories(result.patient).filter((category) =>
        identityCategories.includes(category),
      )
      setNewIdentity((current) => ({
        ...current,
        category: permittedIdentityCategories.includes(current.category)
          ? current.category
          : permittedIdentityCategories[0] || 'STUDENT',
      }))
      setOpen(true)
    } catch (requestError) {
      if (requestError.status === 401) {
        refreshSession()
        return
      }
      setError(requestError.message || 'Patient details could not be loaded.')
    } finally {
      setLoading(false)
    }
  }

  const mutate = async (path, body = {}) => {
    setError('')
    try {
      await apiRequest(path, { method: 'POST', body })
      await loadDetails()
      await onUpdated()
    } catch (requestError) {
      if (requestError.status === 401) {
        refreshSession()
        return
      }
      setError(requestError.message || 'The Patient record could not be updated.')
    }
  }

  const availableIdentityCategories = activeCategories(record || patient).filter((category) =>
    identityCategories.includes(category),
  )

  return (
    <div className="authenticated-patient-row__details">
      <Button variant="secondary" loading={loading} onClick={() => (open ? setOpen(false) : loadDetails())}>
        {open ? 'Hide details' : 'View details and history'}
      </Button>
      {error ? <Alert tone="critical" title="Patient action failed">{error}</Alert> : null}
      {open && record ? (
        <div className="authenticated-record__detail">
          <section>
            <h3>Category assignments</h3>
            {permissions.includes('patients:manage-categories') ? (
              <fieldset className="authenticated-checkboxes">
                <legend>Active categories</legend>
                {patientCategories.map(([value, label]) => (
                  <label key={value}>
                    <input
                      type="checkbox"
                      checked={categories.includes(value)}
                      disabled={
                        value !== 'ADMISSION_APPLICANT' &&
                        categories.includes('ADMISSION_APPLICANT')
                      }
                      onChange={(event) => {
                        setCategories((current) =>
                          event.target.checked
                            ? value === 'ADMISSION_APPLICANT'
                              ? [value]
                              : [...current.filter((category) => category !== 'ADMISSION_APPLICANT'), value]
                            : current.filter((category) => category !== value),
                        )
                      }}
                    />
                    {label}
                  </label>
                ))}
                <Button
                  variant="secondary"
                  onClick={() =>
                    mutate(`/api/patients/${patient.patientId}/categories`, { categories })
                  }
                >
                  Save categories
                </Button>
              </fieldset>
            ) : null}
            <ul className="authenticated-history">
              {record.categoryHistory.map((item) => (
                <li key={item.historyId}>
                  <span>{item.action === 'ACTIVATED' ? 'Added' : 'Removed'} {item.category}</span>
                  <time dateTime={item.occurredAt}>{new Date(item.occurredAt).toLocaleString()}</time>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h3>University identities</h3>
            <ul className="authenticated-identities">
              {record.universityIdentities.map((identity) => (
                <li key={identity.universityIdentityId}>
                  <div>
                    <strong>{identity.identityCategory}</strong>
                    <span>{identity.universityIdentifier}</span>
                    <small>
                      {identity.recordStatus} · {identity.verificationStatus}
                    </small>
                    {identity.verificationHistory.map((event) => (
                      <small key={event.verificationHistoryId}>
                        {event.action === 'REVERSED' ? 'Verification reversed' : 'Verified'}
                        {event.reason ? `: ${event.reason}` : ''} ·{' '}
                        {new Date(event.occurredAt).toLocaleString()}
                      </small>
                    ))}
                  </div>
                  {identity.recordStatus === 'ACTIVE' ? (
                    <div className="authenticated-identity-actions">
                      {permissions.includes('patients:verify-identities') ? (
                        identity.verificationStatus === 'UNVERIFIED' ? (
                          <Button
                            variant="secondary"
                            onClick={() =>
                              mutate(
                                `/api/patients/${patient.patientId}/identities/${identity.universityIdentityId}/verify`,
                              )
                            }
                          >
                            Verify
                          </Button>
                        ) : (
                          <>
                            <label>
                              Reversal reason
                              <input
                                value={reversalReasons[identity.universityIdentityId] || ''}
                                onChange={(event) =>
                                  setReversalReasons((current) => ({
                                    ...current,
                                    [identity.universityIdentityId]: event.target.value,
                                  }))
                                }
                                maxLength={500}
                              />
                            </label>
                            <Button
                              variant="secondary"
                              disabled={!reversalReasons[identity.universityIdentityId]?.trim()}
                              onClick={() =>
                                mutate(
                                  `/api/patients/${patient.patientId}/identities/${identity.universityIdentityId}/reverse-verification`,
                                  { reason: reversalReasons[identity.universityIdentityId] },
                                )
                              }
                            >
                              Reverse verification
                            </Button>
                          </>
                        )
                      ) : null}
                      {permissions.includes('patients:manage-identities') ? (
                        <>
                          <label>
                            Replacement identifier
                            <input
                              value={replacementValues[identity.universityIdentityId] || ''}
                              onChange={(event) =>
                                setReplacementValues((current) => ({
                                  ...current,
                                  [identity.universityIdentityId]: event.target.value,
                                }))
                              }
                              maxLength={200}
                            />
                          </label>
                          <Button
                            variant="secondary"
                            disabled={!replacementValues[identity.universityIdentityId]?.trim()}
                            onClick={() =>
                              mutate(
                                `/api/patients/${patient.patientId}/identities/${identity.universityIdentityId}/replace`,
                                {
                                  category: identity.identityCategory,
                                  identifier: replacementValues[identity.universityIdentityId],
                                },
                              )
                            }
                          >
                            Replace identity
                          </Button>
                        </>
                      ) : null}
                    </div>
                  ) : null}
                </li>
              ))}
            </ul>
            {permissions.includes('patients:manage-identities') &&
            availableIdentityCategories.length > 0 ? (
              <form
                className="authenticated-identity-form"
                onSubmit={(event) => {
                  event.preventDefault()
                  mutate(`/api/patients/${patient.patientId}/identities`, newIdentity)
                  setNewIdentity((current) => ({ ...current, identifier: '' }))
                }}
              >
                <label>
                  Identity category
                  <select
                    value={newIdentity.category}
                    onChange={(event) =>
                      setNewIdentity((current) => ({ ...current, category: event.target.value }))
                    }
                  >
                    {availableIdentityCategories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  University identifier
                  <input
                    value={newIdentity.identifier}
                    onChange={(event) =>
                      setNewIdentity((current) => ({ ...current, identifier: event.target.value }))
                    }
                    maxLength={200}
                    required
                  />
                </label>
                <Button type="submit">Add identity</Button>
              </form>
            ) : null}
          </section>
          {permissions.includes('accounts:link-patient') ? (
            <section>
              <h3>Link a Patient account</h3>
              <p>Enter an existing account UUID with an active Patient role. No identity matching is performed.</p>
              <div className="authenticated-identity-form">
                <label>
                  Account UUID
                  <input
                    value={accountId}
                    onChange={(event) => setAccountId(event.target.value)}
                    maxLength={36}
                  />
                </label>
                <Button
                  variant="secondary"
                  disabled={!accountId.trim()}
                  onClick={() =>
                    mutate(`/api/patients/${patient.patientId}/account-link`, {
                      accountId: accountId.trim(),
                    })
                  }
                >
                  Link account
                </Button>
              </div>
            </section>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}

function ClinicWorkspace({ user }) {
  const [patients, setPatients] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)
  const { refreshSession } = useAuth()

  useEffect(() => {
    const controller = new AbortController()
    apiRequest('/api/patients?limit=50', { signal: controller.signal })
      .then(({ patients: results }) => {
        setPatients(results)
        setStatus('ready')
      })
      .catch((requestError) => {
        if (requestError.name === 'AbortError') return
        if (requestError.status === 401) {
          refreshSession()
          return
        }
        setError(requestError.message || 'Patient records could not be loaded.')
        setStatus('error')
      })
    return () => controller.abort()
  }, [refreshKey, refreshSession])

  const reload = async () => {
    setStatus('loading')
    setError('')
    setRefreshKey((current) => current + 1)
  }
  const permissions = user.permissions || []

  return (
    <section className="authenticated-portal__content" aria-labelledby="portal-title">
      <header className="authenticated-portal__intro">
        <h1 id="portal-title">Patient records</h1>
        <span>Personal information and university identities are restricted to authorized staff.</span>
      </header>
      {permissions.includes('patients:create') ? <PatientCreateForm onCreated={reload} /> : null}
      {status === 'loading' ? <p role="status">Loading Patient records…</p> : null}
      {status === 'error' ? <Alert tone="critical" title="Patient records unavailable">{error}</Alert> : null}
      {status === 'ready' && patients.length === 0 ? (
        <section className="authenticated-record">
          <h2>No Patient records yet</h2>
          <p>Patient records will appear here after an authorized staff member registers one.</p>
        </section>
      ) : null}
      {patients.length > 0 ? (
        <section className="authenticated-record" aria-labelledby="patient-list-title">
          <div className="authenticated-record__heading">
            <div>
              <h2 id="patient-list-title">Patient directory</h2>
              <p>{patients.length} records on this page</p>
            </div>
          </div>
          <ul className="authenticated-patient-list">
            {patients.map((patient) => (
              <li key={patient.patientId} className="authenticated-patient-row">
                <div>
                  <strong>{formatName(patient)}</strong>
                  <span>
                    {activeCategories(patient)
                      .map(
                        (category) =>
                          patientCategories.find(([value]) => value === category)?.[1] || category,
                      )
                      .join(' · ') || 'No active category'}
                  </span>
                </div>
                <PatientDetails patient={patient} permissions={permissions} onUpdated={reload} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </section>
  )
}

export function AuthenticatedPortal() {
  const { role } = useParams()
  const navigate = useNavigate()
  const { status, user, error: sessionError, signOut, refreshSession } = useAuth()
  const [signingOut, setSigningOut] = useState(false)
  const [signOutError, setSignOutError] = useState('')

  if (status === 'loading') return <main className="account-loading">Restoring your session…</main>
  if (status === 'error') {
    return (
      <main className="account-loading">
        <Alert tone="critical" title="Session unavailable">
          {sessionError || 'Your session could not be checked.'}
        </Alert>
        <Button variant="secondary" onClick={() => refreshSession()}>
          Try again
        </Button>
      </main>
    )
  }
  if (status !== 'authenticated' || !user) {
    return <Navigate to="/login" replace state={{ from: `/portal/${role}` }} />
  }

  const path = rolePaths[user.activeRole]
  const expectedRole = role === 'patient' ? 'PATIENT' : role === 'personnel' ? 'CLINIC_PERSONNEL' : 'CLINIC_ADMINISTRATOR'
  if (role !== 'patient' && role !== 'personnel' && role !== 'admin') {
    return <Navigate to={path} replace />
  }
  if (user.activeRole !== expectedRole) return <Navigate to={path} replace />

  const handleSignOut = async () => {
    setSigningOut(true)
    setSignOutError('')
    try {
      await signOut()
      navigate('/login', { replace: true })
    } catch (error) {
      setSignOutError(error.message || 'Sign-out could not be completed.')
    } finally {
      setSigningOut(false)
    }
  }

  return (
    <div className="authenticated-portal">
      <PortalHeader user={user} onSignOut={handleSignOut} signingOut={signingOut} />
      {signOutError ? (
        <div className="authenticated-portal__notice">
          <Alert tone="critical" title="Unable to sign out">{signOutError}</Alert>
        </div>
      ) : null}
      {user.activeRole === 'PATIENT' ? <PatientPortal /> : <ClinicWorkspace user={user} />}
    </div>
  )
}

export function EntryRoute() {
  const { status, user } = useAuth()
  if (status === 'loading') return <main className="account-loading">Checking your session…</main>
  if (status === 'error') return <Navigate to="/login" replace />
  return <Navigate to={user ? rolePaths[user.activeRole] : '/login'} replace />
}
