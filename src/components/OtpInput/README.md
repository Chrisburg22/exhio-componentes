# Código OTP de 6 dígitos

Cajas que se llenan solas, con autocompletado del SMS y pegado.

Componente #16 de la serie de código de [@chris.ramos_dev](https://www.instagram.com/chris.ramos_dev/). React y CSS, sin librerías.

## Uso

```jsx
import { OtpInput } from './OtpInput/OtpInput.jsx'

<OtpInput value onChange />
```

## Archivos

- `otp.js`: Solo dígitos. Limpiar al pegar evita espacios y guiones del SMS.
- `OtpInput.jsx`: Un input y seis cajas. autoComplete="one-time-code" deja que el teléfono sugiera el SMS.
- `OtpInput.css`: Foco, error y éxito. El input real queda invisible encima de las cajas.
- `useOtp.js`: Al completar, verifica. En producción, verify llama a tu servidor.

## Por qué así

- **Un solo input real.** Pegar, borrar y el autocompletado del teléfono funcionan; seis inputs sueltos lo rompen.
- **Verificar en servidor.** El código se valida en el backend; el cliente nunca decide si es correcto.
- **Menos movimiento.** La sacudida de error se apaga con prefers-reduced-motion.

## En un negocio

Un código que no se puede pegar o que no se autocompleta frustra a quien solo quiere entrar. Los detalles de un input OTP deciden si terminan el registro o abandonan.

---

¿Lo quieres armado completo para tu negocio? Escríbeme por WhatsApp al 33 1880 6723.
