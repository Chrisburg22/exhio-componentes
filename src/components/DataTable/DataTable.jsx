import { sortRows } from './sort'
import './DataTable.css'

const COLS = { name: 'Cliente', total: 'Monto' }

export function DataTable({ rows, sort, onSort }) {
  const at = sortRows(rows, sort).map((r) => r.id)
  const mark = sort.dir > 0 ? '↑' : '↓'
  return (
    <div className="dt">
      {Object.entries(COLS).map(([k, label]) => (
        <button key={k} onClick={() => onSort(k)}>
          {label} {sort.key === k && mark}
        </button>
      ))}
      {rows.map((r) => (
        <p key={r.id} style={{ '--i': at.indexOf(r.id) }}>
          <span>{r.name}</span>
          <b>${r.total}</b>
        </p>
      ))}
    </div>
  )
}
