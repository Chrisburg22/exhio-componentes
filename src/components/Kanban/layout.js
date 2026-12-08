export const COLS = ['Por hacer', 'En proceso', 'Listo']

export function layout(cards) {
  const rows = COLS.map(() => 0)
  return cards.map((c) => ({ ...c, row: rows[c.col]++ }))
}

export const move = (cards, id, col) =>
  cards.map((c) => (c.id === id ? { ...c, col } : c))
