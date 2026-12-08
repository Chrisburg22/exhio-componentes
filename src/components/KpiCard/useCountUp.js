import { useState, useEffect } from 'react'

export function useCountUp(to, ms = 900) {
  const [n, setN] = useState(0)
  useEffect(() => {
    const t0 = performance.now()
    let id
    const tick = (now) => {
      const p = Math.min((now - t0) / ms, 1)
      setN(Math.round(to * (1 - (1 - p) ** 3)))
      if (p < 1) id = requestAnimationFrame(tick)
    }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [to, ms])
  return n
}
