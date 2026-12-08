export const RULES = [
  ['8+ caracteres', (p) => p.length >= 8],
  ['Una mayúscula', (p) => /[A-Z]/.test(p)],
  ['Un número', (p) => /\d/.test(p)],
  ['Un símbolo', (p) => /[^A-Za-z0-9]/.test(p)],
]

export const LABELS = [
  'Muy débil', 'Débil', 'Media', 'Buena', 'Fuerte',
]

export const score = (p) =>
  RULES.filter(([, ok]) => ok(p)).length
