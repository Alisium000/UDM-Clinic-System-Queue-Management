import { useState } from 'react'
import { useTheme } from '../../theme/useTheme.js'
import { Button } from '../../components/ui/Button.jsx'
import { patient } from './fixtures.js'

export function PatientSettings() {
  const { theme, setTheme } = useTheme()
  const [saved, setSaved] = useState('')
  return (
    <div className="patient-page">
      <header className="patient-page__header"><div><p className="patient-page__eyebrow">Account</p><h1>Account and settings</h1><p>Preview only. Fictional preferences are not saved to a real account.</p></div></header>
      {saved ? <div className="patient-inline-success" role="status">{saved}</div> : null}
      <section className="settings-section"><h2>Profile</h2><dl className="profile-grid"><div><dt>Name</dt><dd>{patient.name}</dd></div><div><dt>University identifier</dt><dd>{patient.identifier}</dd></div><div><dt>Patient category</dt><dd>{patient.category}</dd></div><div><dt>Account status</dt><dd>{patient.accountStatus}</dd></div></dl><p className="settings-note">Institution-managed identity fields cannot be edited in this preview.</p></section>
      <section className="settings-section"><h2>Appearance</h2><div className="theme-choice-grid">{['light', 'dark', 'system'].map((item) => <label key={item} className={theme === item ? 'is-selected' : ''}><input type="radio" name="theme" checked={theme === item} onChange={() => setTheme(item)} />{item[0].toUpperCase() + item.slice(1)}</label>)}</div></section>
      <section className="settings-section"><h2>Notifications</h2><div className="preference-list">{['Appointment confirmations', 'Appointment changes', 'Queue updates', 'Check-in reminders', 'Clinic availability changes'].map((item) => <label key={item}><span>{item}</span><input type="checkbox" defaultChecked /></label>)}</div></section>
      <section className="settings-section"><h2>Security</h2><p>Password and recovery actions remain unavailable in this frontend preview.</p><div className="action-group"><Button variant="secondary" disabled>Change password</Button><Button variant="secondary" disabled>Manage sessions</Button></div></section>
      <section className="settings-section"><h2>Sign out</h2><p>This preview does not represent an authenticated session.</p><Button variant="secondary" onClick={() => setSaved('Preview sign-out interaction complete. No session was changed.')}>Preview sign out</Button></section>
    </div>
  )
}
