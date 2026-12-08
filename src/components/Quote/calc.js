export const mxn = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
})

export const total = (items, qty) =>
  items.reduce((s, it) => s + it.price * qty[it.id], 0)

export const clamp = (n) => Math.max(0, Math.min(99, n))
