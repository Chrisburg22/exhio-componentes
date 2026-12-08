import './Chat.css'

export function Chat({ messages, typing }) {
  return (
    <div className="chat" aria-live="polite">
      {messages.map((m) => (
        <p key={m.id} className={`msg ${m.from}`}>
          {m.text}
        </p>
      ))}
      {typing && (
        <p className="msg bot dots">
          <i /><i /><i />
        </p>
      )}
    </div>
  )
}
