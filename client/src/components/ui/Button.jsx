export function Button({
  variant = 'primary',
  size = 'medium',
  loading = false,
  className = '',
  type = 'button',
  children,
  ...props
}) {
  return (
    <button
      {...props}
      type={type}
      className={`button button--${variant} button--${size} ${className}`}
      aria-busy={loading || undefined}
      disabled={loading || props.disabled}
    >
      {loading ? 'Loading…' : children}
    </button>
  )
}
