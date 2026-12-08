export function genSlots(from = 9, to = 14, step = 30) {
  const out = []
  for (let m = from * 60; m < to * 60; m += step) {
    const h = String(Math.floor(m / 60)).padStart(2, '0')
    const min = String(m % 60).padStart(2, '0')
    out.push(`${h}:${min}`)
  }
  return out
}
