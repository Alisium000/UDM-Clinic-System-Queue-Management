import { Monitor, Moon, Sun } from 'lucide-react'
import { useTheme } from './useTheme.js'

const options = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'system', label: 'System', icon: Monitor },
]

export function ThemeControl({ className = '', compact = false }) {
  const { preference, setThemePreference } = useTheme()

  return (
    <fieldset className={`theme-control ${compact ? 'theme-control--compact' : ''} ${className}`}>
      <legend>Theme preference</legend>
      <div className="theme-control__options">
        {options.map(({ value, label, icon: Icon }) => (
          <label className="theme-control__option" key={value}>
            <input
              type="radio"
              name="theme-preference"
              value={value}
              checked={preference === value}
              onChange={() => setThemePreference(value)}
              onClick={() => setThemePreference(value)}
              title={`${label} theme`}
            />
            <span title={`${label} theme`}>
              <Icon aria-hidden="true" size={16} />
              {label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
