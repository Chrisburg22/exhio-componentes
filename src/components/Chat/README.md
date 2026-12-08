# Chat con "escribiendo…"

Burbujas, puntos que rebotan y respuestas a preguntas frecuentes.

Componente #95 de la serie de código de [@chris.ramos_dev](https://www.instagram.com/chris.ramos_dev/). React y CSS, sin librerías.

## Uso

```jsx
import { Chat } from './Chat/Chat.jsx'

<Chat messages typing />
```

## Archivos

- `chat.js`: Preguntas frecuentes. Una lista de patrones: simple, rápida y sin costo por mensaje.
- `Chat.jsx`: Burbujas y puntitos
- `Chat.css`: Puntos que rebotan. animation-delay escalona cada punto.
- `useChat.js`: Enviar, esperar, responder. En producción, la respuesta viene del servidor.

## Por qué así

- **aria-live="polite".** Los lectores de pantalla anuncian cada mensaje nuevo sin interrumpir.
- **El "escribiendo" importa.** Una pausa breve hace que la respuesta se sienta natural, no brusca.
- **Respuesta con alternativa.** Si no hay coincidencia, avisa que un asesor responderá: nadie se queda sin respuesta.

## En un negocio

Los clientes preguntan lo mismo una y otra vez: horarios, precios, cómo llegar. Un chat que responde lo frecuente libera tu tiempo para las conversaciones que sí cierran ventas.

---

¿Lo quieres armado completo para tu negocio? Escríbeme por WhatsApp al 33 1880 6723.
