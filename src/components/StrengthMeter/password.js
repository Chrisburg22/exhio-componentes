import { z } from 'zod'

export const Password = z
  .string()
  .min(8, 'Mínimo 8 caracteres')
  .regex(/[A-Z]/, 'Falta una mayúscula')
  .regex(/\d/, 'Falta un número')
  .regex(/[^A-Za-z0-9]/, 'Falta un símbolo')

// Se valida también en la API: nunca solo en el front.
