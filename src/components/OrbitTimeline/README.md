# Línea de tiempo orbital

Las etapas giran en órbita; al elegir una, se acomoda arriba y muestra su detalle.

Componente #09 de la serie de código de [@chris.ramos_dev](https://www.instagram.com/chris.ramos_dev/). React y CSS, sin librerías.

## Uso

```jsx
import { OrbitTimeline } from './OrbitTimeline/OrbitTimeline.jsx'

<OrbitTimeline items turn />
```

## Archivos

- `geometry.js`: Un círculo con trigonometría. turn va de 0 a 1: una vuelta completa.
- `OrbitTimeline.jsx`: Un botón por etapa. Cada nodo es un botón real con su aria-label.
- `OrbitTimeline.css`: Un nodo que se acomoda. La posición va en translate: no recalcula el diseño.
- `useOrbit.js`: Un solo ciclo de animación. requestAnimationFrame con tiempo real, no con pasos fijos.

## Por qué así

- **Un botón por etapa.** Cada nodo es un &lt;button&gt;: teclado, foco y lector de pantalla funcionan desde el inicio.
- **Se detiene al apuntar.** Un nodo en movimiento es difícil de pulsar: al pasar el cursor o enfocar, el giro se pausa.
- **Respeta "menos movimiento".** Con prefers-reduced-motion no gira solo y la selección salta directo a su lugar.

## En un negocio

Cuando un proyecto tiene varias etapas, mostrarlas todas a la vez abruma. Una vista que las acomoda y deja abrir una por una explica el avance sin saturar la pantalla.

---

¿Lo quieres armado completo para tu negocio? Escríbeme por WhatsApp al 33 1880 6723.
