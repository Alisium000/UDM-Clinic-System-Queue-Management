import { useCallback, useEffect, useState } from 'react'
import { AuthContext } from './auth-context.js'
import { apiRequest } from './api.js'

export function AuthProvider({ children }) {
  const [session, setSession] = useState({ status: 'loading', user: null, error: '' })

  const refreshSession = useCallback(async (signal) => {
    try {
      const result = await apiRequest('/api/auth/session', { signal })
      setSession({ status: 'authenticated', user: result.user, error: '' })
    } catch (error) {
      if (error.name === 'AbortError') return
      if (error.status === 401) {
        setSession({ status: 'anonymous', user: null, error: '' })
        return
      }
      setSession({
        status: 'error',
        user: null,
        error: error.message || 'Unable to restore your session.',
      })
    }
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    apiRequest('/api/auth/session', { signal: controller.signal })
      .then((result) => {
        setSession({ status: 'authenticated', user: result.user, error: '' })
      })
      .catch((error) => {
        if (error.name === 'AbortError') return
        if (error.status === 401) {
          setSession({ status: 'anonymous', user: null, error: '' })
          return
        }
        setSession({
          status: 'error',
          user: null,
          error: error.message || 'Unable to restore your session.',
        })
      })
    return () => controller.abort()
  }, [])

  const signIn = useCallback(async ({ identifier, password, role }) => {
    const result = await apiRequest('/api/auth/login', {
      method: 'POST',
      body: { identifier, password, role },
    })
    setSession({ status: 'authenticated', user: result.user, error: '' })
    return result.user
  }, [])

  const signOut = useCallback(async () => {
    await apiRequest('/api/auth/logout', { method: 'POST', body: {} })
    setSession({ status: 'anonymous', user: null, error: '' })
  }, [])

  return (
    <AuthContext.Provider value={{ ...session, signIn, signOut, refreshSession }}>
      {children}
    </AuthContext.Provider>
  )
}
