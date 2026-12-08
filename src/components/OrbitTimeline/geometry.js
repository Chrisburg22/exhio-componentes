const TAU = Math.PI * 2

export function place(i, n, turn, r) {
  const a = (i / n + turn) * TAU - Math.PI / 2
  return `${Math.cos(a) * r}px ${Math.sin(a) * r}px`
}

export function target(turn, i, n) {
  const goal = -i / n
  return goal + Math.round(turn - goal)
}

export function step(t, dt, goal, { still, held }) {
  if (goal === null) {
    return still || held ? t : t + dt * 0.03
  }
  if (still) return goal
  return t + (goal - t) * Math.min(1, dt * 8)
}
