export function sortRows(rows, { key, dir }) {
  return [...rows].sort((a, b) => {
    const x = a[key]
    const y = b[key]
    const diff = typeof x === 'number'
      ? x - y
      : x.localeCompare(y, 'es')
    return diff * dir
  })
}
