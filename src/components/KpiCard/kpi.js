export const trend = (delta) =>
  delta >= 0 ? 'up' : 'down'

export function sparkPath(data, w = 120, h = 36) {
  const max = Math.max(...data)
  const min = Math.min(...data)
  const f = (n) => n.toFixed(1)
  const pt = (v, i) => {
    const x = (i / (data.length - 1)) * w
    const y = h - ((v - min) / (max - min)) * h
    return `${i ? 'L' : 'M'}${f(x)} ${f(y)}`
  }
  return data.map(pt).join(' ')
}
