import { trend, sparkPath } from './kpi'
import './KpiCard.css'

export function KpiCard({ label, value, delta, data }) {
  const dir = trend(delta)
  return (
    <article className="kpi">
      <small>{label}</small>
      <strong>{value}</strong>
      <span className={`kpi-delta ${dir}`}>
        {dir === 'up' ? '▲' : '▼'} {Math.abs(delta)}%
      </span>
      <svg viewBox="0 0 120 36">
        <path d={sparkPath(data)} pathLength="1" />
      </svg>
    </article>
  )
}
