import { mxn, total } from './calc'
import './Quote.css'

export function Quote({ items, qty, add }) {
  return (
    <div className="qt">
      {items.map(({ id, name, price }) => (
        <div className="qt-row" key={id}>
          <span>{name}</span>
          <button onClick={() => add(id, -1)}>−</button>
          <b>{qty[id]}</b>
          <button onClick={() => add(id, 1)}>+</button>
          <em>{mxn.format(price * qty[id])}</em>
        </div>
      ))}
      <p className="qt-total">
        Total <b>{mxn.format(total(items, qty))}</b>
      </p>
    </div>
  )
}
