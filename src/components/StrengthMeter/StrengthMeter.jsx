import { RULES, LABELS, score } from './strength'
import './StrengthMeter.css'

export function StrengthMeter({ password }) {
  const s = score(password)
  return (
    <div className="pw">
      <div className="pw-bars" data-score={s}>
        {[1, 2, 3, 4].map((n) => (
          <i key={n} className={n <= s ? 'on' : ''} />
        ))}
      </div>
      <b>{LABELS[s]}</b>
      <ul>
        {RULES.map(([label, ok]) => (
          <li key={label} data-ok={ok(password)}>
            {label}
          </li>
        ))}
      </ul>
    </div>
  )
}
