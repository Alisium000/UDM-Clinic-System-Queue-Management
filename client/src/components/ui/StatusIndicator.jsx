export function StatusIndicator({ tone = 'neutral', children }) {
  return (
    <span className="status-indicator" data-tone={tone}>
      <span className="status-indicator__dot" aria-hidden="true" />
      {children}
    </span>
  )
}
