export async function book(day, time) {
  const res = await fetch('/api/citas', {
    method: 'POST',
    body: JSON.stringify({ day, time }),
  })
  if (res.status === 409) {
    throw new Error('Ese horario ya se ocupó')
  }
  return res.json()
}

// SQL: UNIQUE (day, time) impide la doble reserva.
