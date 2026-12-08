const plain = (s) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

export const filter = (items, q) =>
  items.filter((it) => plain(it.label).includes(plain(q)))

export const next = (i, len, d) => (i + d + len) % len
