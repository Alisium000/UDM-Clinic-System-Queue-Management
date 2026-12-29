export const patient = {
  name: 'Alex Dimas',
  identifier: '2024-0001',
  category: 'UDM student',
  accountStatus: 'Active',
}

export const currentAcademicYear = '2026-2027'

export const appointment = {
  reference: 'STU-001',
  service: 'General consultation',
  dateLabel: 'MON',
  day: '04',
  month: 'JAN',
  time: '9:00 AM - 9:30 AM',
  status: 'Confirmed',
}

export const appointmentServices = [
  {
    id: 'general-consultation',
    name: 'General consultation',
    description: 'Fictional student appointment availability.',
  },
  {
    id: 'medical-certificate-review',
    name: 'Medical certificate review',
    description: 'Fictional student appointment availability.',
  },
]

export const appointmentAvailability = {
  'general-consultation': {
    '2027-01-04': {
      slots: [
        { id: 'general-jan4-0900', start: '9:00 AM', end: '9:30 AM', remaining: 4, capacity: 8 },
        { id: 'general-jan4-1030', start: '10:30 AM', end: '11:00 AM', remaining: 3, capacity: 6 },
      ],
    },
    '2027-01-05': {
      slots: [{ id: 'general-jan5-1330', start: '1:30 PM', end: '2:00 PM', remaining: 2, capacity: 6 }],
    },
    '2027-01-06': {
      slots: [
        { id: 'general-jan6-0900', start: '9:00 AM', end: '9:30 AM', remaining: 0, capacity: 8 },
        { id: 'general-jan6-1030', start: '10:30 AM', end: '11:00 AM', remaining: 0, capacity: 6 },
      ],
    },
    '2027-01-07': { closed: true, slots: [] },
    '2027-01-08': {
      slots: [
        { id: 'general-jan8-0900', start: '9:00 AM', end: '9:30 AM', remaining: 0, capacity: 6 },
        { id: 'general-jan8-1030', start: '10:30 AM', end: '11:00 AM', remaining: 5, capacity: 6 },
      ],
    },
  },
  'medical-certificate-review': {
    '2027-01-04': {
      slots: [{ id: 'certificate-jan4-1330', start: '1:30 PM', end: '2:00 PM', remaining: 1, capacity: 5 }],
    },
    '2027-01-05': {
      slots: [{ id: 'certificate-jan5-0900', start: '9:00 AM', end: '9:30 AM', remaining: 0, capacity: 5 }],
    },
    '2027-01-06': { closed: true, slots: [] },
    '2027-01-08': {
      slots: [{ id: 'certificate-jan8-0900', start: '9:00 AM', end: '9:30 AM', remaining: 3, capacity: 5 }],
    },
  },
}

export const appointments = [
  {
    reference: 'STU-001',
    service: 'General consultation',
    date: 'Monday, January 4, 2027',
    window: '9:00 AM - 9:30 AM',
    status: 'Confirmed',
  },
  {
    reference: 'STU-002',
    service: 'Medical certificate review',
    date: 'Tuesday, January 5, 2027',
    window: '1:30 PM - 2:00 PM',
    status: 'Pending',
  },
  {
    reference: 'STU-003',
    service: 'General consultation',
    date: 'Saturday, December 12, 2026',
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
    attendingPersonnel: 'Clinic Personnel A',
    summary: 'General consultation completed. Follow the care guidance provided at the visit.',
    appointmentReference: 'STU-003',
  },
  {
    reference: 'VIS-2294',
    date: 'October 22, 2025',
    service: 'Medical certificate review',
    status: 'Completed',
    attendingPersonnel: 'Clinic Personnel B',
    summary: 'Medical certificate review completed. No detailed clinical notes are shown here.',
    appointmentReference: 'STU-004',
  },
]

export const medicalRequirementPreviewStates = {
  Pending: {
    description: 'Bring the required physical documents to the campus clinic.',
    verificationProgress: 'Verification has not started.',
    submittedAt: null,
  },
  Received: {
    description: 'The clinic has received the physical documents for this academic year.',
    verificationProgress: 'Submitted and awaiting verification.',
    submittedAt: 'October 14, 2026',
  },
  'Under verification': {
    description: 'Clinic personnel are verifying the received physical documents.',
    verificationProgress: 'Clinic verification is in progress.',
    submittedAt: 'October 14, 2026',
  },
  Verified: {
    description: 'The submitted physical requirements are verified for this academic year.',
    verificationProgress: 'Physical requirements are verified for this academic year.',
    submittedAt: 'October 14, 2026',
  },
  'Requires follow-up': {
    description:
      'Visit the campus clinic with the physical documents requested by clinic personnel.',
    verificationProgress: 'Further in-person submission is needed.',
    submittedAt: 'October 14, 2026',
  },
}

export const clinicEvents = [
  {
    id: 'event-flu-awareness',
    title: 'Influenza awareness week',
    description: 'Learn about seasonal influenza prevention and when to seek clinic guidance.',
    date: 'January 12-16, 2027',
    location: 'Campus clinic lobby',
    status: 'Upcoming',
    notice: 'Fictional event preview. No registration is offered here.',
  },
  {
    id: 'event-healthy-practices',
    title: 'Healthy practices at school',
    description: 'A short clinic information session about everyday health practices.',
    date: 'January 21, 2027',
    location: 'Student activity area',
    status: 'Upcoming',
    notice: 'Fictional event preview. Follow posted campus notices for real details.',
  },
  {
    id: 'event-blood-donor',
    title: 'Blood donor information day',
    description: 'Read general information about the university blood donor activity.',
    date: 'February 5, 2027',
    location: 'To be announced',
    status: 'Planned',
    notice: 'Fictional event preview. No event sign-up is available.',
  },
]

export const onsiteRegistrationSequenceExamples = ['UDM-C-001', 'UDM-C-002', 'UDM-C-003']

export const notifications = [
  {
    id: 'NOT-301',
    category: 'Appointment confirmation',
    title: 'Your appointment is confirmed',
    description: 'General consultation is scheduled for Monday, January 4.',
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
