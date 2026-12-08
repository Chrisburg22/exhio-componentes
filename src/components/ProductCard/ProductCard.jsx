import { Options } from './Options'
import { COLORS, NAMES, SIZES, SHIRT, mxn } from './product'
import './ProductCard.css'

export function ProductCard({ p, v, set }) {
  const pick = (k) => (val) => set({ ...v, [k]: val })
  const fill = COLORS[v.color]
  return (
    <article className="pc">
      <svg viewBox="0 0 100 100">
        <path d={SHIRT} style={{ fill }} />
      </svg>
      <div>
        <h4>{p.name}</h4>
        <b>{mxn(p.price)}</b>
        <Options items={NAMES} hex={COLORS}
          value={v.color} onChange={pick('color')} />
        <Options items={SIZES} value={v.size}
          onChange={pick('size')} />
      </div>
    </article>
  )
}
