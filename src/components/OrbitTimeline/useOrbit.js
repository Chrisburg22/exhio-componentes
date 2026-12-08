import { useEffect, useRef, useState } from 'react'
import { step, target } from './geometry'

const calm = '(prefers-reduced-motion: reduce)'

export function useOrbit(items) {
  const [turn, setTurn] = useState(0)
  const [activeId, setActiveId] = useState(null)
  const init = { turn: 0, goal: null, held: false, still: false }
  const s = useRef(init)

  useEffect(() => {
    s.current.still = matchMedia(calm).matches
    let last = performance.now()
    let raf = requestAnimationFrame(function loop(now) {
      const dt = Math.min((now - last) / 1000, 0.1)
      const c = s.current
      last = now
      c.turn = step(c.turn, dt, c.goal, c)
      setTurn(c.turn)
      raf = requestAnimationFrame(loop)
    })
    return () => cancelAnimationFrame(raf)
  }, [])

  const select = (id) => {
    const c = s.current
    const i = items.findIndex((it) => it.id === id)
    const same = id === activeId
    c.goal = same ? null : target(c.turn, i, items.length)
    setActiveId(same ? null : id)
  }
  const set = (v) => () => (s.current.held = v)
  const hold = {
    onPointerEnter: set(true),
    onPointerLeave: set(false),
    onFocus: set(true),
    onBlur: set(false),
  }
  return { turn, activeId, select, hold }
}
