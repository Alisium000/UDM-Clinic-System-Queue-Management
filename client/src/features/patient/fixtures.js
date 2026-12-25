export const patient = {
  name: 'Alex Dimas',
  identifier: '2024-0001',
  category: 'Student',
  accountStatus: 'Active',
}

export const appointment = {
  reference: 'APPT-10428',
  service: 'General consultation',
  dateLabel: 'MON',
  day: '28',
  month: 'JAN',
  time: '9:00 AM - 9:30 AM',
  status: 'Confirmed',
}

export const appointments = [
  {
    reference: 'APPT-10428',
    service: 'General consultation',
    date: 'Monday, January 28',
    window: '9:00 AM - 9:30 AM',
    status: 'Confirmed',
  },
  {
    reference: 'APPT-10431',
    service: 'Medical certificate review',
    date: 'Friday, February 7',
    window: '1:30 PM - 2:00 PM',
    status: 'Pending',
  },
  {
    reference: 'APPT-10388',
    service: 'General consultation',
    date: 'December 12, 2025',
    window: '10:30 AM - 11:00 AM',
    status: 'Completed',
  },
]

export const visits = [
  {
    reference: 'VIS-2381',
    date: 'December 12, 2025',
    service: 'General consultation',
    status: 'Completed',
    appointmentReference: 'APPT-10388',
  },
  {
    reference: 'VIS-2294',
    date: 'October 22, 2025',
    service: 'Medical certificate review',
    status: 'Completed',
    appointmentReference: 'APPT-10291',
  },
]

export const notifications = [
  {
    id: 'NOT-301',
    category: 'Appointment confirmation',
    title: 'Your appointment is confirmed',
    description: 'General consultation is scheduled for Monday, January 28.',
    time: '12 minutes ago',
    unread: true,
  },
  {
    id: 'NOT-298',
    category: 'Queue update',
    title: 'Your previous queue entry is complete',
    description: 'You can view the record in your visit history.',
    time: 'Yesterday',
    unread: true,
  },
  {
    id: 'NOT-290',
    category: 'Clinic availability',
    title: 'Clinic hours changed for the preview',
    description: 'This fictional notice demonstrates availability updates.',
    time: 'January 20',
    unread: false,
  },
]
