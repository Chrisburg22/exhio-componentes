# Tablero Kanban

Las tarjetas se mueven entre etapas, sin librerías.

Componente #02 de la serie de código de [@chris.ramos_dev](https://www.instagram.com/chris.ramos_dev/). React y CSS, sin librerías.

## Uso

```jsx
import { Kanban } from './Kanban/Kanban.jsx'

<Kanban cards={cards} />
```

## Archivos

- `layout.js`: Posición calculada. Cada tarjeta sabe su columna; la fila sale de una cuenta.
- `Kanban.jsx`: Un solo prop
- `Kanban.css`: Se mueve con CSS. left y top con transition: sin librerías de animación.
- `useBoard.js`: Mover sin esperar. Actualización optimista: si el servidor falla, regresa.

## Por qué así

- **Estado optimista.** La tarjeta se mueve al instante; si el servidor falla, vuelve a su lugar.
- **Layout derivado.** La fila no se guarda: se calcula de la lista y nunca se desincroniza.
- **Animación con CSS.** Cambiar left y top basta: el navegador interpola el movimiento.

## En un negocio

En casi todo negocio el trabajo pasa por etapas: por hacer, en proceso, listo. Un tablero así vuelve visible qué sigue y qué se atoró, y es de las primeras pantallas que construyo a la medida.

---

¿Lo quieres armado completo para tu negocio? Escríbeme por WhatsApp al 33 1880 6723.
