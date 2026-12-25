import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Bell, ChevronRight, Menu, PanelLeftClose, PanelLeftOpen, UserRound, X } from 'lucide-react'
import { ThemeControl } from '../theme/ThemeControl.jsx'

const SIDEBAR_STORAGE_KEY = 'udm-clinic-sidebar-collapsed'

function readCollapsed() {
  try {
    return window.localStorage.getItem(SIDEBAR_STORAGE_KEY) === 'true'
  } catch {
    return false
  }
}

function NavigationList({ groups, collapsed = false, onNavigate }) {
  return (
    <nav className="app-navigation" aria-label="Primary navigation">
      {groups.map((group) => (
        <div className="app-navigation__group" key={group.label}>
          {!collapsed ? <p className="app-navigation__label">{group.label}</p> : null}
          {group.items.map(({ label, icon: Icon, to }) => (
            <NavLink
              className={({ isActive }) =>
                `app-navigation__item${isActive ? ' app-navigation__item--active' : ''}`
              }
              to={to}
              key={to}
              title={collapsed ? label : undefined}
              onClick={onNavigate}
            >
              <Icon aria-hidden="true" size={18} strokeWidth={1.8} />
              {!collapsed ? <span>{label}</span> : null}
            </NavLink>
          ))}
        </div>
      ))}
    </nav>
  )
}

function AccountMenu({ accountName = 'Sample User', accountRole = 'Development preview' }) {
  return (
    <details className="account-menu">
      <summary aria-label="Open account menu">
        <span className="account-avatar" aria-hidden="true">
          <UserRound size={18} />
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
        <button type="button" disabled>
          Sign out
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
        <Link className="app-brand" to="/app-preview/patient" aria-label="UDM Clinic preview home">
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
            <button
              className="icon-button app-header-notifications"
              type="button"
              aria-label="Notifications"
              title="Notifications"
            >
              <Bell size={19} />
            </button>
            <button
              className="icon-button app-header-account"
              type="button"
              aria-label="Open account settings"
              title="Account"
              onClick={() => {
                window.location.href = '/app-preview/patient/settings'
              }}
            >
              <UserRound size={18} />
            </button>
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
          </aside>
        </div>
      ) : null}
    </div>
  )
}
