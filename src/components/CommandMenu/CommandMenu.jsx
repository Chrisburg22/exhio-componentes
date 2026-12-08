import { filter } from './cmd'
import './CommandMenu.css'

export function CommandMenu({ items, query, active }) {
  const list = filter(items, query)
  const cls = (i) => (i === active ? 'on' : '')
  return (
    <div className="cmd">
      <div className="cmd-input">
        <kbd>Ctrl K</kbd> {query || 'Escribe un comando…'}
      </div>
      <ul>
        {list.map((it, i) => (
          <li key={it.id} className={cls(i)}>
            {it.label} <kbd>{it.hint}</kbd>
          </li>
        ))}
        {!list.length && <li>Sin resultados</li>}
      </ul>
    </div>
  )
}
