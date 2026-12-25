import { useEffect, useMemo, useState } from 'react'
import { ThemeContext, THEME_STORAGE_KEY } from './theme-context.js'

function getStoredPreference() {
  try {
    const preference = window.localStorage.getItem(THEME_STORAGE_KEY)
    return preference === 'light' || preference === 'dark' || preference === 'system'
      ? preference
      : 'light'
  } catch {
    return 'light'
  }
}

function resolveTheme(preference, mediaQuery) {
  if (preference === 'system') {
    return mediaQuery.matches ? 'dark' : 'light'
  }
  return preference
}

export function ThemeProvider({ children }) {
  const [preference, setPreference] = useState(getStoredPreference)
  const [resolvedTheme, setResolvedTheme] = useState(() =>
    resolveTheme(getStoredPreference(), window.matchMedia('(prefers-color-scheme: dark)')),
  )

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const applyTheme = () => setResolvedTheme(resolveTheme(preference, mediaQuery))

    applyTheme()
    mediaQuery.addEventListener?.('change', applyTheme)
    return () => mediaQuery.removeEventListener?.('change', applyTheme)
  }, [preference])

  useEffect(() => {
    document.documentElement.dataset.theme = resolvedTheme
    const themeColor = document.querySelector('meta[name="theme-color"]')
    if (themeColor) {
      themeColor.setAttribute('content', resolvedTheme === 'dark' ? '#101C16' : '#F7F8F4')
    }
  }, [resolvedTheme])

  const setThemePreference = (nextPreference) => {
    if (!['light', 'dark', 'system'].includes(nextPreference)) return
    setPreference(nextPreference)
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextPreference)
    } catch {
      // Theme remains usable for the current session if storage is unavailable.
    }
  }

  const value = useMemo(
    () => ({ preference, resolvedTheme, setThemePreference }),
    [preference, resolvedTheme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
