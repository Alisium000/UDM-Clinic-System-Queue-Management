import { Alert } from '../ui/Alert.jsx'

const statuses = {
  invalid: {
    tone: 'critical',
    title: 'Sign-in could not be completed',
    body: 'Check the account identifier and password, then try again.',
  },
  pending: {
    tone: 'warning',
    title: 'Registration pending review',
    body: 'This fictional request is awaiting a clinic-administrator review.',
  },
  inactive: {
    tone: 'information',
    title: 'Account inactive',
    body: 'This fictional account is not currently available for sign-in.',
  },
  suspended: {
    tone: 'critical',
    title: 'Account suspended',
    body: 'This fictional account cannot access protected services.',
  },
  unavailable: {
    tone: 'warning',
    title: 'Temporary service unavailability',
    body: 'The account-access service is temporarily unavailable.',
  },
}

export function AccountStatus({ state = 'invalid' }) {
  const status = statuses[state] || statuses.invalid
  return (
    <Alert tone={status.tone} title={status.title}>
      {status.body}
    </Alert>
  )
}
