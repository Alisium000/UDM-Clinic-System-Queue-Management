import { useParams, useSearchParams } from 'react-router-dom'
import { LoginPage } from './LoginPage.jsx'
import { ActivationPage } from './ActivationPage.jsx'
import { RegistrationPage } from './RegistrationPage.jsx'
import { RecoveryPage } from './RecoveryPage.jsx'
import { AccountAccessLayout } from '../../layouts/AccountAccessLayout.jsx'
import { AccountStatus } from '../../components/account/AccountStatus.jsx'

export function AccountPreview() {
  const { view = 'login' } = useParams()
  const [searchParams] = useSearchParams()
  const state = searchParams.get('state')

  if (view === 'activation') return <ActivationPage preview previewState={state} />
  if (view === 'registration') return <RegistrationPage preview previewState={state} />
  if (view === 'recovery') return <RecoveryPage preview previewState={state} />
  if (view === 'status') {
    return (
      <AccountAccessLayout
        preview
        backTo="/login"
        backLabel="Back to sign in"
        title="Account status"
        description="Fictional presentation only. No private account status was evaluated."
      >
        <AccountStatus state={state} />
      </AccountAccessLayout>
    )
  }
  return <LoginPage preview previewState={state} />
}
