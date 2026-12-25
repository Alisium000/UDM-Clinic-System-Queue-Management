export function Alert({ tone = 'information', title, children }) {
  return (
    <div className="alert" data-tone={tone} role={tone === 'critical' ? 'alert' : 'status'}>
      <strong>{title}</strong>
      {children ? <p>{children}</p> : null}
    </div>
  )
}
