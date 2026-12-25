import { useSyncExternalStore } from 'react'
import { notifications as initialNotifications } from './fixtures.js'

let notifications = initialNotifications.map((item) => ({ ...item }))
const listeners = new Set()

function emit() {
  listeners.forEach((listener) => listener())
}

export function getNotifications() {
  return notifications
}

export function subscribeNotifications(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function markNotificationRead(reference) {
  notifications = notifications.map((item) =>
    item.id === reference ? { ...item, unread: false } : item,
  )
  emit()
}

export function markAllNotificationsRead() {
  notifications = notifications.map((item) => ({ ...item, unread: false }))
  emit()
}

export function useNotifications() {
  return useSyncExternalStore(subscribeNotifications, getNotifications)
}
