# Botón con brillo

Un destello recorre el botón. Solo CSS, respeta "menos movimiento".

Componente #63 de la serie de código de [@chris.ramos_dev](https://www.instagram.com/chris.ramos_dev/). React y CSS, sin librerías.

## Uso

```jsx
import { ShimmerButton } from './ShimmerButton/ShimmerButton.jsx'

<ShimmerButton>Cotizar</ShimmerButton>
```

## Archivos

- `ShimmerButton.jsx`: Un botón normal. ...props conserva onClick, disabled y type.
- `ShimmerButton.css`: Degradado y forma. overflow: hidden recorta el brillo a la forma del botón.
- `ShimmerButton.css`: Un pseudo-elemento que viaja. Animar transform es barato: no recalcula el diseño.
- `ShimmerButton.css`: Foco y menos movimiento

## Por qué así

- **Solo transform.** transform se anima en la GPU; animar left o width haría tropezar la página.
- **Respeta al usuario.** prefers-reduced-motion apaga el brillo a quien se marea con animaciones.
- **Un botón real.** Es un <button>: funciona con teclado, foco y lector de pantalla desde el inicio.

## En un negocio

Un botón de "Cotizar" que se nota recibe más clics, pero un efecto que estorba o marea cuesta clientes. La diferencia está en los detalles: rendimiento, foco y accesibilidad.

---

¿Lo quieres armado completo para tu negocio? Escríbeme por WhatsApp al 33 1880 6723.
