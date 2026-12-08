export const LEN = 6

export function clean(text, len = LEN) {
  return text.replace(/\D/g, '').slice(0, len)
}

export function mask(value, len = LEN) {
  const cells = Array.from({ length: len })
  return cells.map((_, i) => value[i] || '')
}
