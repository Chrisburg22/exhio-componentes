import { useState } from 'react'

export function useSort(initial) {
  const [sort, set] = useState(initial)
  const onSort = (key) =>
    set((s) => ({
      key,
      dir: s.key === key ? -s.dir : 1,
    }))
  return [sort, onSort]
}
