import { useState } from 'react'
import { Bell, ChevronRight } from 'lucide-react'
import { Button } from '../../components/ui/Button.jsx'
import { notifications as initialNotifications } from './fixtures.js'

export function PatientNotifications() {
  const [notifications, setNotifications] = useState(initialNotifications)
  const unread = notifications.filter((item) => item.unread).length
  const markAll = () => setNotifications((items) => items.map((item) => ({ ...item, unread: false })))
  return (
    <div className="patient-page">
      <header className="patient-page__header"><div><p className="patient-page__eyebrow">Updates</p><h1>Notifications</h1><p>{unread} unread preview notifications.</p></div><Button variant="secondary" onClick={markAll} disabled={unread === 0}>Mark all as read</Button></header>
      <div className="notification-list">{notifications.map((item) => <article className={`notification-item${item.unread ? ' is-unread' : ''}`} key={item.id}><span className="notification-item__icon"><Bell size={18} /></span><div><small>{item.category}</small><h2>{item.title}</h2><p>{item.description}</p><time>{item.time}</time></div><button type="button" className="icon-button" aria-label={`Mark ${item.title} as read`} onClick={() => setNotifications((items) => items.map((entry) => entry.id === item.id ? { ...entry, unread: false } : entry))}><ChevronRight size={20} /></button></article>)}</div>
    </div>
  )
}
