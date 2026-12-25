export function IconButton({ label, className = '', children, ...props }) {
  return (
    <button className={`icon-button ${className}`} type="button" aria-label={label} {...props}>
      {children}
    </button>
  )
}
