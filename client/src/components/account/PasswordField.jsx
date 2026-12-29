import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

export function PasswordField({
  id,
  label,
  value,
  onChange,
  error,
  description,
  autoComplete = 'current-password',
  placeholder = 'Enter password',
}) {
  const [visible, setVisible] = useState(false)

  return (
    <div className="account-field">
      <label htmlFor={id}>{label}</label>
      <div className="account-password">
        <input
          id={id}
          name={id}
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={
            error ? `${id}-error` : description ? `${id}-description` : undefined
          }
        />
        <button
          type="button"
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-pressed={visible}
          onClick={() => setVisible((current) => !current)}
        >
          {visible ? <EyeOff aria-hidden="true" size={18} /> : <Eye aria-hidden="true" size={18} />}
        </button>
      </div>
      {description ? (
        <p className="account-field__description" id={`${id}-description`}>
          {description}
        </p>
      ) : null}
      {error ? (
        <p className="account-field__error" id={`${id}-error`} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}
