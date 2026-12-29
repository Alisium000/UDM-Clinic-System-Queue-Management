import {
  Bell,
  CalendarDays,
  ClipboardCheck,
  ClipboardList,
  History,
  LayoutDashboard,
  Settings,
  Siren,
  Stethoscope,
  UserCog,
  Users,
  QrCode,
  FileCheck2,
  Building2,
  BarChart3,
} from 'lucide-react'

export const roleLabels = {
  patient: 'Patient',
  personnel: 'Clinic Personnel',
  admin: 'Clinic Administrator',
}

export const navigationByRole = {
  patient: [
    {
      label: 'Main',
      items: [
        { label: 'Dashboard', icon: LayoutDashboard, to: '/app-preview/patient' },
        { label: 'Appointments', icon: CalendarDays, to: '/app-preview/patient/appointments' },
        { label: 'Medical History', icon: History, to: '/app-preview/patient/history' },
        {
          label: 'Medical Requirements',
          icon: FileCheck2,
          to: '/app-preview/patient/requirements',
        },
        {
          label: 'Events & Announcements',
          icon: CalendarDays,
          to: '/app-preview/patient/events',
        },
      ],
    },
    {
      label: 'Account',
      items: [
        { label: 'Notifications', icon: Bell, to: '/app-preview/patient/notifications' },
        { label: 'Profile & Settings', icon: Settings, to: '/app-preview/patient/settings' },
      ],
    },
  ],
  personnel: [
    {
      label: 'Operations',
      items: [
        { label: 'Overview', icon: LayoutDashboard, to: '/app-preview/personnel' },
        { label: 'Appointments', icon: CalendarDays, to: '/app-preview/personnel/appointments' },
        { label: 'Shared clinic QR', icon: QrCode, to: '/app-preview/personnel/qr-registration' },
        { label: 'Queue management', icon: ClipboardList, to: '/app-preview/personnel/queue' },
        { label: 'Check-in', icon: ClipboardCheck, to: '/app-preview/personnel/check-in' },
        { label: 'Urgent cases', icon: Siren, to: '/app-preview/personnel/urgent-cases' },
        { label: 'Visit records', icon: Stethoscope, to: '/app-preview/personnel/visit-records' },
      ],
    },
  ],
  admin: [
    {
      label: 'Workspace',
      items: [
        { label: 'Executive Overview', icon: LayoutDashboard, to: '/app-preview/admin' },
        { label: 'Personnel Management', icon: Users, to: '/app-preview/admin/personnel' },
        { label: 'Appointment Management', icon: CalendarDays, to: '/app-preview/admin/appointments' },
        { label: 'Queue Monitoring', icon: ClipboardList, to: '/app-preview/admin/queue' },
        { label: 'Services Management', icon: Building2, to: '/app-preview/admin/services' },
        { label: 'Medical Requirements', icon: FileCheck2, to: '/app-preview/admin/requirements' },
      ],
    },
    {
      label: 'Insights',
      items: [
        { label: 'Reports & analytics', icon: BarChart3, to: '/app-preview/admin/reports' },
      ],
    },
    {
      label: 'Configuration',
      items: [
        { label: 'Clinic Settings', icon: Settings, to: '/app-preview/admin/settings' },
      ],
    },
    {
      label: 'Account',
      items: [
        { label: 'Administrator Account', icon: UserCog, to: '/app-preview/admin/settings?section=account' },
      ],
    },
  ],
}
