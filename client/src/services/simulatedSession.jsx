import { useState } from 'react'
import { getDemoAccount } from '../config/demoAccounts.js'
import { SimulatedSessionContext } from './simulatedSessionContext.js'

const SESSION_STORAGE_KEY = 'udm-clinic-demo-account'

function readActiveAccount() {
  try {
    const accountId = window.sessionStorage.getItem(SESSION_STORAGE_KEY)
    return getDemoAccount(accountId) || null
  } catch {
    return null
  }
}

export function SimulatedSessionProvider({ children }) {
  const [activeAccount, setActiveAccountState] = useState(readActiveAccount)

  const setActiveAccount = (accountId) => {
    const account = getDemoAccount(accountId)
    setActiveAccountState(account || null)
    try {
      if (account) {
        window.sessionStorage.setItem(SESSION_STORAGE_KEY, account.id)
      } else {
        window.sessionStorage.removeItem(SESSION_STORAGE_KEY)
      }
    } catch {
      // The in-memory session remains usable if browser storage is unavailable.
    }
  }

  const clearActiveAccount = () => setActiveAccount(null)

  return (
    <SimulatedSessionContext.Provider
      value={{ activeAccount, setActiveAccount, clearActiveAccount }}
    >
      {children}
    </SimulatedSessionContext.Provider>
  )
}
