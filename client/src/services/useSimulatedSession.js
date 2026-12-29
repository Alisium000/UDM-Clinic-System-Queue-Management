import { useContext } from 'react'
import { SimulatedSessionContext } from './simulatedSessionContext.js'

export function useSimulatedSession() {
  const context = useContext(SimulatedSessionContext)
  if (!context) {
    throw new Error('useSimulatedSession must be used inside SimulatedSessionProvider')
  }
  return context
}
