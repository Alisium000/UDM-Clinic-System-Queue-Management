import { useState } from 'react'
import { Building2, CalendarDays, ClipboardList, GraduationCap, Megaphone, UserRound } from 'lucide-react'
import { Button } from '../../components/ui/Button.jsx'
import { FormField } from '../../components/ui/FormField.jsx'

export function AdminSettings() {
  const [section, setSection] = useState('Clinic information')
  const [saved, setSaved] = useState(false)
  const sections = [
    ['Clinic information', Building2],
    ['Operating schedule', CalendarDays],
    ['Academic year', GraduationCap],
    ['Appointment rules', ClipboardList],
    ['Queue configuration', ClipboardList],
    ['Announcements', Megaphone],
    ['Administrator account', UserRound],
  ]

  function save() {
    setSaved(true)
  }

  return (
    <div className="admin-page admin-settings-layout">
      <aside className="admin-settings-nav" aria-label="Clinic settings sections">
        {sections.map(([name, Icon]) => (
          <button type="button" className={section === name ? 'is-active' : ''} onClick={() => { setSection(name); setSaved(false) }} key={name}><Icon size={18} /> {name}</button>
        ))}
      </aside>

      <section className="admin-panel admin-settings-content" aria-labelledby="settings-heading">
        <header className="admin-panel__header"><div><p>Local preview settings</p><h2 id="settings-heading">{section}</h2></div></header>
        {section === 'Clinic information' ? (
          <div className="admin-form-grid">
            <FormField label="Clinic name" htmlFor="clinic-name"><input id="clinic-name" defaultValue="UDM Clinic" /></FormField>
            <FormField label="University name" htmlFor="university-name"><input id="university-name" defaultValue="Universidad de Manila" /></FormField>
            <FormField label="Contact details" htmlFor="clinic-contact"><input id="clinic-contact" defaultValue="Fictional clinic contact" /></FormField>
            <FormField label="Clinic location" htmlFor="clinic-location"><input id="clinic-location" defaultValue="Campus clinic" /></FormField>
          </div>
        ) : section === 'Operating schedule' ? (
          <div className="admin-form-grid">
            <FormField label="Opening time" htmlFor="open-time"><input id="open-time" type="time" defaultValue="08:00" /></FormField>
            <FormField label="Closing time" htmlFor="close-time"><input id="close-time" type="time" defaultValue="17:00" /></FormField>
            <FormField label="Operating days" htmlFor="operating-days"><input id="operating-days" defaultValue="Monday through Saturday" /></FormField>
            <FormField label="Non-operating day" htmlFor="closed-day"><input id="closed-day" defaultValue="Sunday" readOnly /></FormField>
          </div>
        ) : section === 'Academic year' ? (
          <div className="admin-form-grid">
            <FormField label="Current academic year" htmlFor="academic-year"><input id="academic-year" defaultValue="2026-2027" /></FormField>
            <FormField label="Submission start" htmlFor="submission-start"><input id="submission-start" type="date" defaultValue="2026-01-05" /></FormField>
            <FormField label="Submission end" htmlFor="submission-end"><input id="submission-end" type="date" defaultValue="2026-03-31" /></FormField>
            <FormField label="Status visibility" htmlFor="status-visible"><select id="status-visible" defaultValue="Visible"><option>Visible</option><option>Hidden</option></select></FormField>
          </div>
        ) : section === 'Appointment rules' ? (
          <div className="admin-form-grid">
            <FormField label="Default duration" htmlFor="default-duration"><select id="default-duration" defaultValue="20"><option value="15">15 minutes</option><option value="20">20 minutes</option><option value="30">30 minutes</option></select></FormField>
            <FormField label="Default daily capacity" htmlFor="default-capacity"><input id="default-capacity" type="number" min="1" defaultValue="24" /></FormField>
            <FormField label="Booking availability" htmlFor="booking"><select id="booking" defaultValue="Open"><option>Open</option><option>Limited</option><option>Closed</option></select></FormField>
            <FormField label="Scheduling restriction" htmlFor="restriction"><select id="restriction" defaultValue="No Sundays"><option>No Sundays</option><option>Manual approval</option></select></FormField>
          </div>
        ) : section === 'Queue configuration' ? (
          <div className="admin-queue-settings">
            <dl><div><dt>Shared prefix</dt><dd>UDM-C</dd></div><div><dt>Sequence scope</dt><dd>Medical and Dental</dd></div><div><dt>Reset</dt><dd>Daily</dd></div><div><dt>Number recycling</dt><dd>Disabled for completed/cancelled entries</dd></div><div><dt>Historical records</dt><dd>Retained</dd></div></dl>
            <p>Online appointments continue to use separate STU references.</p>
          </div>
        ) : section === 'Announcements' ? (
          <div className="admin-form-grid">
            <FormField label="Announcement title" htmlFor="announcement-title"><input id="announcement-title" defaultValue="Clinic schedule reminder" /></FormField>
            <FormField label="Visibility" htmlFor="announcement-visible"><select id="announcement-visible" defaultValue="Patient portal"><option>Patient portal</option><option>Internal only</option><option>Hidden</option></select></FormField>
            <FormField label="Announcement text" htmlFor="announcement-text"><textarea id="announcement-text" rows="4" defaultValue="Fictional clinic announcement preview." /></FormField>
            <FormField label="Notification preference" htmlFor="notification-preference"><select id="notification-preference" defaultValue="In-app only"><option>In-app only</option><option>In-app and email preview</option></select></FormField>
          </div>
        ) : (
          <dl className="admin-detail-list"><div><dt>Administrator</dt><dd>Clinic Administrator</dd></div><div><dt>Role</dt><dd>Clinic Administrator</dd></div><div><dt>Theme</dt><dd>Uses the shared theme control</dd></div><div><dt>Authentication</dt><dd>Preview only</dd></div></dl>
        )}

        {saved ? <p className="admin-inline-success" role="status">Preview settings updated locally. No backend settings were saved.</p> : null}
        {section !== 'Administrator account' ? <div className="admin-settings-actions"><Button onClick={save}>Save preview settings</Button></div> : null}
      </section>
    </div>
  )
}
