import { useState } from 'react'
import { useTheme } from '../../theme/useTheme.js'
import { Button } from '../../components/ui/Button.jsx'
import { patient } from './fixtures.js'
import { Sun, Moon, Monitor } from 'lucide-react'

export function PatientSettings() {
  const { theme, setTheme } = useTheme()
  const [saved, setSaved] = useState('')
  return (
    <div className="patient-page">
      {saved ? <div className="patient-inline-success" role="status">{saved}</div> : null}
      <section className="settings-section settings-profile"><h2>Profile</h2><div className="profile-summary"><span className="profile-avatar" aria-hidden="true">AD</span><dl><div><dt>Name</dt><dd>{patient.name}</dd></div><div><dt>University identifier</dt><dd>{patient.identifier}</dd></div><div><dt>Patient category</dt><dd>{patient.category}</dd></div><div><dt>Account status</dt><dd>{patient.accountStatus}</dd></div></dl></div><p className="settings-note">Institution-managed identity fields cannot be edited in this preview.</p></section>
      <section className="settings-section"><h2>Appearance</h2><div className="theme-choice-grid">{[
        { value: 'light', label: 'Light', icon: Sun },
        { value: 'dark', label: 'Dark', icon: Moon },
        { value: 'system', label: 'System', icon: Monitor },
      ].map(({ value, label, icon: Icon }) => <label key={value} className={theme === value ? 'is-selected' : ''}><input type="radio" name="theme" checked={theme === value} onChange={() => setTheme(value)} /><span className="theme-choice-preview" aria-hidden="true"><Icon size={18} /></span><span>{label}</span></label>)}</div></section>
      <section className="settings-section"><h2>Notifications</h2><div className="preference-list">{['Appointment confirmations', 'Appointment changes', 'Queue updates', 'Check-in reminders', 'Clinic availability changes'].map((item) => <label key={item}><span>{item}</span><input className="switch-input" type="checkbox" defaultChecked aria-label={item} /></label>)}</div></section>
      <section className="settings-section"><h2>Security</h2><p>Password and recovery actions remain unavailable in this frontend preview.</p><div className="action-group"><Button variant="secondary" disabled>Change password</Button><Button variant="secondary" disabled>Manage sessions</Button></div></section>
      <section className="settings-section"><h2>Sign out</h2><p>This preview does not represent an authenticated session.</p><Button variant="secondary" onClick={() => setSaved('Preview sign-out interaction complete. No session was changed.')}>Preview sign out</Button></section>
    </div>
  )
}
