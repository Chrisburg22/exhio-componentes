import { useState } from 'react'
import { move } from './layout'

export function useBoard(initial) {
  const [cards, set] = useState(initial)
  async function moveCard(id, col) {
    const prev = cards
    set(move(cards, id, col))
    const res = await fetch(`/api/cards/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ col }),
    })
    if (!res.ok) set(prev)
  }
  return { cards, moveCard }
}
