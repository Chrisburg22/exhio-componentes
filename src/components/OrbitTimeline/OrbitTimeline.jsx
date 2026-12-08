import './OrbitTimeline.css'
import { place } from './geometry'

export function OrbitTimeline(props) {
  const { items, turn, activeId, onSelect, hold } = props
  const n = items.length
  const on = items.find((it) => it.id === activeId)
  return (
    <section className="orb" {...hold}>
      <div className="orb-sky">
        <span className="orb-core" aria-hidden="true" />
        {items.map((it, i) => (
          <button
            key={it.id}
            className="orb-node"
            aria-pressed={it.id === activeId}
            aria-label={`${it.title}, ${it.when}`}
            style={{ translate: place(i, n, turn, 112) }}
            onClick={() => onSelect(it.id)}
          >
            {i + 1}
          </button>
        ))}
      </div>
      <article className="orb-card" aria-live="polite">
        {on ? (
          <>
            <small>{on.when}</small>
            <h3>{on.title}</h3>
            <p>{on.text}</p>
          </>
        ) : (
          <p>Toca una etapa para ver el detalle.</p>
        )}
      </article>
    </section>
  )
}
