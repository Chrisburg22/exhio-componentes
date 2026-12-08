import { STEPS, stateOf } from './state'
import './OrderTracker.css'

export function OrderTracker({ current }) {
  return (
    <ol className="tracker">
      {STEPS.map((label, i) => (
        <li
          key={label}
          className={stateOf(i, current)}
        >
          <span className="dot">
            {i < current ? '✓' : i + 1}
          </span>
          <span className="label">{label}</span>
        </li>
      ))}
    </ol>
  )
}
