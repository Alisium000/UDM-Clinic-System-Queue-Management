export function Button({
  variant = 'primary',
  size = 'medium',
  loading = false,
  className = '',
  children,
  ...props
}) {
  return (
    <button
      {...props}
      type="button"
      className={`button button--${variant} button--${size} ${className}`}
      aria-busy={loading || undefined}
      disabled={loading || props.disabled}
    >
      {loading ? 'Loading…' : children}
    </button>
  )
}
