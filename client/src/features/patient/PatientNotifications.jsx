import { Bell, ChevronRight } from 'lucide-react'
import { Button } from '../../components/ui/Button.jsx'
import {
  markAllNotificationsRead,
  markNotificationRead,
  useNotifications,
} from './notificationStore.js'

export function PatientNotifications() {
  const notifications = useNotifications()
  const unread = notifications.filter((item) => item.unread).length
  const markAll = () => markAllNotificationsRead()
  return (
    <div className="patient-page">
      {unread === 0 ? <div className="notification-empty" role="status"><Bell size={24} /><h2>No unread notifications</h2><p>You are all caught up.</p></div> : null}
      {unread > 0 ? <div className="notification-list-actions"><span>{unread} unread preview {unread === 1 ? 'notification' : 'notifications'}.</span><Button variant="secondary" onClick={markAll}>Mark all as read</Button></div> : null}
      <div className="notification-list">{notifications.map((item) => <article className={`notification-item${item.unread ? ' is-unread' : ''}`} key={item.id}><span className="notification-item__icon"><Bell size={18} /></span><div><small>{item.category}</small><h2>{item.title}</h2><p>{item.description}</p><time>{item.time}</time></div><button type="button" className="icon-button" aria-label={`Mark ${item.title} as read`} onClick={() => markNotificationRead(item.id)} disabled={!item.unread}><ChevronRight size={20} /></button></article>)}</div>
    </div>
  )
}
