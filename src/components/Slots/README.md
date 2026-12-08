# Horarios de citas

Elige un horario libre; los ocupados se bloquean solos.

Componente #83 de la serie de código de [@chris.ramos_dev](https://www.instagram.com/chris.ramos_dev/). React y CSS, sin librerías.

## Uso

```jsx
import { Slots } from './Slots/Slots.jsx'

<Slots slots taken picked />
```

## Archivos

- `horarios.js`: Se generan solos. Cambia from, to y step y obtienes otra agenda.
- `Slots.jsx`: Botones accesibles
- `Slots.css`: Ocupado, libre y elegido. aria-pressed también sirve como selector de estilo.
- `book.js`: Y si dos eligen lo mismo. El servidor responde 409 al segundo que llegue.

## Por qué así

- **Deshabilitar no es proteger.** Un horario bloqueado en pantalla no evita que otra persona reserve al mismo tiempo.
- **UNIQUE en la base de datos.** Un índice único (día, hora) hace imposible la doble reserva, aunque falle el código.
- **409 Conflict.** El código de estado correcto para "ya está ocupado": el front muestra un mensaje claro.

## En un negocio

Muchos negocios agendan citas por mensajes y se les empalman. Un selector que solo muestra horas libres, y una base de datos que impide el choque, convierte el caos en una agenda.

---

¿Lo quieres armado completo para tu negocio? Escríbeme por WhatsApp al 33 1880 6723.
