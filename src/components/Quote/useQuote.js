import { useState } from 'react'
import { clamp } from './calc'

export function useQuote(items) {
  const [qty, setQty] = useState(
    Object.fromEntries(items.map((i) => [i.id, 0]))
  )
  const add = (id, d) =>
    setQty((q) => ({ ...q, [id]: clamp(q[id] + d) }))
  return { qty, add }
}
