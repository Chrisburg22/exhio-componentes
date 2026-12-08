export const STEPS = [
  'Recibido',
  'Preparando',
  'En camino',
  'Entregado',
]

export const stateOf = (i, current) =>
  i < current ? 'done'
  : i === current ? 'active'
  : ''
