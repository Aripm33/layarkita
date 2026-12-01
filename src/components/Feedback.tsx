export function Loading({ text = 'Memuat data…' }: { text?: string }) {
  return <div className="state" role="status"><div className="spinner" />{text}</div>
}

export function ErrorMessage({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="state error" role="alert">
      <p>{message}</p>
      {onRetry && <button onClick={onRetry}>Coba lagi</button>}
    </div>
  )
}

export function EmptyState({ title, text }: { title: string; text?: string }) {
  return <div className="state"><h3>{title}</h3>{text && <p>{text}</p>}</div>
}
