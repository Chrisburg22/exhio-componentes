import { useState, useRef } from 'react'

export function useUndo(ms = 5000) {
  const [pending, setPending] = useState(null)
  const timer = useRef()
  const remove = (item, commit) => {
    clearTimeout(timer.current)
    setPending(item)
    timer.current = setTimeout(() => {
      commit(item)
      setPending(null)
    }, ms)
  }
  const undo = () => {
    clearTimeout(timer.current)
    setPending(null)
  }
  return { pending, remove, undo }
}
