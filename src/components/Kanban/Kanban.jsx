import { COLS, layout } from './layout'
import './Kanban.css'

export function Kanban({ cards }) {
  return (
    <div className="kb">
      {COLS.map((name, i) => (
        <h4 key={name} style={{ '--x': i }}>{name}</h4>
      ))}
      {layout(cards).map((c) => (
        <article
          key={c.id}
          className="kb-card"
          data-col={c.col}
          style={{ '--x': c.col, '--y': c.row }}
        >
          <b>#{c.id}</b> {c.title}
        </article>
      ))}
    </div>
  )
}
