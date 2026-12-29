import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { Bell, ChevronRight, Menu, PanelLeftClose, PanelLeftOpen, UserRound, X } from 'lucide-react'
import { ThemeControl } from '../theme/ThemeControl.jsx'
import { useNotifications } from '../features/patient/notificationStore.js'
import { useSimulatedSession } from '../services/useSimulatedSession.js'

const SIDEBAR_STORAGE_KEY = 'udm-clinic-sidebar-collapsed'

const previewRoles = [
  { value: 'patient', label: 'Patient', shortLabel: 'Patient', to: '/app-preview/patient' },
  {
    value: 'personnel',
    label: 'Clinic Personnel',
    shortLabel: 'Personnel',
    to: '/app-preview/personnel',
  },
  {
    value: 'admin',
    label: 'Clinic Administrator',
    shortLabel: 'Admin',
    to: '/app-preview/admin',
  },
]

function readPreviewRole(pathname) {
  if (pathname.startsWith('/app-preview/personnel')) return 'personnel'
  if (pathname.startsWith('/app-preview/admin')) return 'admin'
  if (pathname.startsWith('/app-preview/patient')) return 'patient'
  return 'patient'
}

function PreviewRoleSwitcher() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const { setActiveAccount } = useSimulatedSession()
  const activeRole = readPreviewRole(pathname)

  return (
    <div className="preview-role-switcher-header">
      <span className="preview-role-switcher-header__dev" title="Development preview only">
        DEV
      </span>
      <label className="preview-role-selector">
        <span className="preview-role-selector__label">Preview role</span>
        <select
          value={activeRole}
          onChange={(event) => {
            const role = previewRoles.find((item) => item.value === event.target.value)
            if (role) {
              setActiveAccount(role.value)
              navigate(role.to)
            }
          }}
          aria-label="Switch development preview role"
        >
          {previewRoles.map((role) => (
            <option key={role.value} value={role.value}>
              {role.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}

function readCollapsed() {
  try {
    return window.localStorage.getItem(SIDEBAR_STORAGE_KEY) === 'true'
  } catch {
    return false
  }
}

function NavigationList({ groups, collapsed = false, onNavigate }) {
  const { pathname } = useLocation()
  const notifications = useNotifications()
  const unreadCount = notifications.filter((item) => item.unread).length
  const isItemActive = (to) => {
    if (to === '/app-preview/patient') return pathname === to
    if (to === '/app-preview/personnel') return pathname === to
    if (to === '/app-preview/admin') return pathname === to
    if (to.includes('/appointments'))
      return pathname === to || pathname.startsWith('/app-preview/patient/appointments/')
    if (pathname.startsWith('/app-preview/personnel'))
      return pathname === to || pathname.startsWith(`${to}/`)
    if (pathname.startsWith('/app-preview/admin'))
      return pathname === to || pathname.startsWith(`${to}/`)
    if (to.includes('/queue'))
      return pathname === to || pathname.startsWith('/app-preview/patient/queue/')
    if (to.includes('/history'))
      return pathname === to || pathname.startsWith('/app-preview/patient/history/')
    return pathname === to
  }
  return (
    <nav className="app-navigation" aria-label="Primary navigation">
      {groups.map((group) => (
        <div className="app-navigation__group" key={group.label}>
          {!collapsed ? <p className="app-navigation__label">{group.label}</p> : null}
          {group.items.map(({ label, icon: Icon, to }) => (
            <NavLink
              className={() =>
                `app-navigation__item${isItemActive(to) ? ' app-navigation__item--active' : ''}`
              }
              to={to}
              key={to}
              title={collapsed ? label : undefined}
              aria-current={isItemActive(to) ? 'page' : undefined}
              onClick={onNavigate}
            >
              <Icon aria-hidden="true" size={18} strokeWidth={1.8} />
              {!collapsed ? <span>{label}</span> : null}
              {label === 'Notifications' && unreadCount > 0 ? (
                <span
                  className="navigation-notification-badge"
                  aria-label={`${unreadCount} unread notifications`}
                >
                  {unreadCount}
                </span>
              ) : null}
            </NavLink>
          ))}
        </div>
      ))}
    </nav>
  )
}

function AccountMenu({ accountName = 'Sample User', accountRole = 'Development preview' }) {
  const navigate = useNavigate()
  const { clearActiveAccount } = useSimulatedSession()
  const initials = accountName
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
  return (
    <details className="account-menu">
      <summary aria-label="Open account menu">
        <span className="account-avatar" aria-hidden="true">
          {initials}
        </span>
        <span className="account-menu__copy">
          <strong>{accountName}</strong>
          <small>{accountRole}</small>
        </span>
        <ChevronRight aria-hidden="true" size={16} />
      </summary>
      <div className="account-menu__panel">
        <Link to="?section=account">Account settings</Link>
        <Link to="?section=portals">Authorized portal switching</Link>
        <button
          type="button"
          onClick={() => {
            clearActiveAccount()
            navigate('/login')
          }}
        >
          Log out
        </button>
      </div>
    </details>
  )
}

export function AppShell({
  roleLabel,
  groups,
  breadcrumbs = [],
  title,
  description,
  actions,
  children,
  accountName,
  accountRole,
}) {
  const [collapsed, setCollapsed] = useState(readCollapsed)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const drawerRef = useRef(null)
  const drawerTriggerRef = useRef(null)
  const notifications = useNotifications()
  const unreadCount = notifications.filter((item) => item.unread).length
  const { pathname } = useLocation()
  const activePreviewRoute = pathname.startsWith('/app-preview/personnel')
    ? '/app-preview/personnel'
    : pathname.startsWith('/app-preview/admin')
      ? '/app-preview/admin'
      : '/app-preview/patient'

  useEffect(() => {
    try {
      window.localStorage.setItem(SIDEBAR_STORAGE_KEY, String(collapsed))
    } catch {
      // Sidebar remains usable for the session if storage is unavailable.
    }
  }, [collapsed])

  useEffect(() => {
    if (!drawerOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    drawerRef.current?.querySelector('button, a')?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false)
        drawerTriggerRef.current?.focus()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [drawerOpen])

  useEffect(() => {
    const media = window.matchMedia('(min-width: 960px)')
    const handleResize = () => {
      if (media.matches) setDrawerOpen(false)
    }
    media.addEventListener?.('change', handleResize)
    return () => media.removeEventListener?.('change', handleResize)
  }, [])

  return (
    <div className={`app-shell${collapsed ? ' app-shell--collapsed' : ''}`}>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <aside className="app-sidebar" aria-label="Application sidebar">
        <Link className="app-brand" to={activePreviewRoute} aria-label="UDM Clinic preview home">
          <span className="app-brand__mark" aria-hidden="true">
            UDM
          </span>
          {!collapsed ? (
            <span className="app-brand__copy">
              <strong>UDM Clinic</strong>
              <small>Queue Management</small>
            </span>
          ) : null}
        </Link>
        <NavigationList groups={groups} collapsed={collapsed} />
        <div className="app-sidebar__footer">
          <AccountMenu accountName={accountName} accountRole={accountRole} />
          <button
            className="sidebar-toggle"
            type="button"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-expanded={!collapsed}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            onClick={() => setCollapsed((value) => !value)}
          >
            {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
            {!collapsed ? <span>Collapse sidebar</span> : null}
          </button>
        </div>
      </aside>

      <div className="app-frame">
        <header className="app-header">
          <button
            ref={drawerTriggerRef}
            className="icon-button app-mobile-toggle"
            type="button"
            aria-label="Open navigation"
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen(true)}
          >
            <Menu size={20} />
          </button>
          <button
            className="icon-button app-desktop-toggle"
            type="button"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-expanded={!collapsed}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            onClick={() => setCollapsed((value) => !value)}
          >
            {collapsed ? <PanelLeftOpen size={20} /> : <PanelLeftClose size={20} />}
          </button>
          <Link
            className="app-mobile-brand"
            to={activePreviewRoute}
            aria-label="UDM Clinic portal preview"
          >
            <span aria-hidden="true">UDM</span>
            <span>
              <strong>UDM Clinic</strong>
              <small>Patient portal</small>
            </span>
          </Link>
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            {breadcrumbs.map((item, index) => (
              <span key={`${item.label}-${index}`}>
                {index > 0 ? <span aria-hidden="true">/</span> : null}
                {item.to ? (
                  <Link to={item.to}>{item.label}</Link>
                ) : (
                  <span aria-current="page">{item.label}</span>
                )}
              </span>
            ))}
          </nav>
          <div className="app-header__actions">
            {import.meta.env.DEV ? <PreviewRoleSwitcher /> : null}
            <Link
              className="icon-button app-header-notifications"
              aria-label="Notifications"
              title="Notifications"
              to={activePreviewRoute}
            >
              <Bell size={19} />
              {unreadCount > 0 ? (
                <span className="header-notification-badge">{unreadCount}</span>
              ) : null}
            </Link>
            <Link
              className="icon-button app-header-account"
              aria-label="Open account settings"
              title="Account"
              to={activePreviewRoute}
            >
              <UserRound size={18} />
            </Link>
            <ThemeControl compact />
          </div>
        </header>

        <main className="app-main" id="main-content">
          {title ? (
            <header className="page-header">
              <div>
                <p className="page-header__context">{roleLabel}</p>
                <h1>{title}</h1>
                {description ? <p>{description}</p> : null}
              </div>
              {actions ? <div className="action-group">{actions}</div> : null}
            </header>
          ) : null}
          {children}
        </main>
      </div>

      {drawerOpen ? (
        <div
          className="mobile-drawer-layer"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setDrawerOpen(false)
          }}
        >
          <aside
            ref={drawerRef}
            className="mobile-drawer"
            aria-label="Mobile navigation"
            aria-modal="true"
            role="dialog"
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                event.preventDefault()
                setDrawerOpen(false)
                drawerTriggerRef.current?.focus()
              }
            }}
          >
            <div className="mobile-drawer__header">
              <Link
                className="app-brand"
                to="/app-preview/patient"
                onClick={() => setDrawerOpen(false)}
              >
                <span className="app-brand__mark" aria-hidden="true">
                  UDM
                </span>
                <span className="app-brand__copy">
                  <strong>UDM Clinic</strong>
                  <small>Queue Management</small>
                </span>
              </Link>
              <button
                className="icon-button"
                type="button"
                aria-label="Close navigation"
                onClick={() => setDrawerOpen(false)}
              >
                <X size={20} />
              </button>
            </div>
            <NavigationList groups={groups} onNavigate={() => setDrawerOpen(false)} />
            <div className="mobile-drawer__account">
              <AccountMenu accountName={accountName} accountRole={accountRole} />
            </div>
          </aside>
        </div>
      ) : null}
    </div>
  )
}
