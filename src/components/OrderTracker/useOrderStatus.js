import { useEffect, useState } from 'react'

export function useOrderStatus(id) {
  const [step, setStep] = useState(0)

  useEffect(() => {
    const t = setInterval(async () => {
      const r = await fetch(`/api/orders/${id}`)
      const data = await r.json()
      setStep(data.step)
    }, 5000)
    return () => clearInterval(t)
  }, [id])

  return step
}
