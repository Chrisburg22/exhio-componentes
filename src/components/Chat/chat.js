const msg = (from) => (text) => ({
  id: crypto.randomUUID(),
  from,
  text,
})
export const me = msg('me')
export const bot = msg('bot')

const FAQ = [
  [/horario|abren/i, 'Abrimos lun a sáb, 9 a 18 h.'],
  [/cotiza|cuesta/i, 'Sin costo. ¿Te la preparo?'],
]

export const answer = (q) =>
  FAQ.find(([re]) => re.test(q))?.[1] ??
  'Un asesor te responde pronto.'
