export const demoAccounts = [
  {
    id: 'patient',
    name: 'Alex Student',
    accountType: 'Patient',
    identifier: '2026-00001',
    destination: '/app-preview/patient',
  },
  {
    id: 'personnel',
    name: 'Jordan Reyes',
    accountType: 'Clinic Personnel',
    identifier: 'EMP-001',
    destination: '/app-preview/personnel',
  },
  {
    id: 'admin',
    name: 'Morgan Santos',
    accountType: 'Clinic Administrator',
    identifier: 'ADM-001',
    destination: '/app-preview/admin',
  },
]

export function getDemoAccount(accountId) {
  return demoAccounts.find((account) => account.id === accountId)
}
