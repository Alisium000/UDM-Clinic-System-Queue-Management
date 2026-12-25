import {
  Bell,
  CalendarDays,
  ClipboardCheck,
  ClipboardList,
  History,
  LayoutDashboard,
  ScrollText,
  Settings,
  ShieldCheck,
  Siren,
  Stethoscope,
  UserCog,
  Users,
  Building2,
  BarChart3,
  TicketCheck,
} from 'lucide-react'

export const roleLabels = {
  patient: 'Patient',
  personnel: 'Clinic Personnel',
  admin: 'Clinic Administrator',
  superAdmin: 'Super Administrator',
}

export const navigationByRole = {
  patient: [
    {
      label: 'Main',
      items: [
        { label: 'Overview', icon: LayoutDashboard, to: '/app-preview/patient' },
        { label: 'Appointments', icon: CalendarDays, to: '/app-preview/patient/appointments' },
        { label: 'My queue', icon: TicketCheck, to: '/app-preview/patient/queue' },
        { label: 'Visit history', icon: History, to: '/app-preview/patient/history' },
      ],
    },
    {
      label: 'Account',
      items: [
        { label: 'Notifications', icon: Bell, to: '/app-preview/patient/notifications' },
        { label: 'Account & settings', icon: Settings, to: '/app-preview/patient/settings' },
      ],
    },
  ],
  personnel: [
    {
      label: 'Operations',
      items: [
        { label: 'Overview', icon: LayoutDashboard, to: '/app-preview/personnel' },
        { label: 'Appointments', icon: CalendarDays, to: '/app-preview/personnel/appointments' },
        { label: 'Queue management', icon: ClipboardList, to: '/app-preview/personnel/queue' },
        { label: 'Check-in', icon: ClipboardCheck, to: '/app-preview/personnel/check-in' },
        { label: 'Urgent cases', icon: Siren, to: '/app-preview/personnel/urgent-cases' },
        { label: 'Visit records', icon: Stethoscope, to: '/app-preview/personnel/visit-records' },
      ],
    },
  ],
  admin: [
    {
      label: 'Administration',
      items: [
        { label: 'Overview', icon: LayoutDashboard, to: '/app-preview/admin' },
        { label: 'Accounts & registration', icon: Users, to: '/app-preview/admin/accounts' },
        { label: 'Clinic services', icon: Building2, to: '/app-preview/admin/services' },
        { label: 'Schedules & capacity', icon: CalendarDays, to: '/app-preview/admin/schedules' },
        { label: 'Personnel permissions', icon: ShieldCheck, to: '/app-preview/admin/permissions' },
        { label: 'Reports & analytics', icon: BarChart3, to: '/app-preview/admin/reports' },
        { label: 'Audit access', icon: ScrollText, to: '/app-preview/admin/audit' },
        { label: 'System settings', icon: Settings, to: '/app-preview/admin/settings' },
      ],
    },
  ],
  superAdmin: [
    {
      label: 'Administration',
      items: [
        { label: 'Overview', icon: LayoutDashboard, to: '/app-preview/super-admin' },
        { label: 'Administrator accounts', icon: UserCog, to: '/app-preview/super-admin/accounts' },
        { label: 'Clinic services', icon: Building2, to: '/app-preview/super-admin/services' },
        {
          label: 'Schedules & capacity',
          icon: CalendarDays,
          to: '/app-preview/super-admin/schedules',
        },
        {
          label: 'Global permissions',
          icon: ShieldCheck,
          to: '/app-preview/super-admin/permissions',
        },
        { label: 'Reports & analytics', icon: BarChart3, to: '/app-preview/super-admin/reports' },
        { label: 'Authorized audit', icon: ScrollText, to: '/app-preview/super-admin/audit' },
        { label: 'System settings', icon: Settings, to: '/app-preview/super-admin/settings' },
      ],
    },
  ],
}
