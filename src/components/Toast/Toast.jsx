import './Toast.css'

export function Toast({ message, onUndo, ms = 5000 }) {
  if (!message) return null
  return (
    <div className="toast" role="status">
      <span>{message}</span>
      <button onClick={onUndo}>Deshacer</button>
      <i style={{ animationDuration: `${ms}ms` }} />
    </div>
  )
}
