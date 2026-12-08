import { useState } from 'react'
import { filter, next } from './cmd'

export function useCommand(items, run) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const list = filter(items, query)
  const go = (d) =>
    setActive(next(active, list.length, d))
  const onKey = (e) => {
    if (e.key === 'ArrowDown') go(1)
    if (e.key === 'ArrowUp') go(-1)
    if (e.key === 'Enter') run(list[active])
  }
  return { query, setQuery, active, onKey }
}
