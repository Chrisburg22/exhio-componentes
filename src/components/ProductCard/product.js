export const COLORS = {
  Negro: '#1d2a30',
  Arena: '#d9c7a3',
  Menta: '#6fc7cf',
}
export const SIZES = ['CH', 'M', 'G']

export const SHIRT = [
  'M30 14l-20 14 8 14 10-5v43h44V37l10 5 8-14',
  '-20-14c-4 6-10 9-20 9s-16-3-20-9z',
].join('')
export const NAMES = Object.keys(COLORS)

export const mxn = (n) =>
  n.toLocaleString('es-MX', {
    style: 'currency',
    currency: 'MXN',
  })
