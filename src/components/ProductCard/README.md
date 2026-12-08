# Tarjeta con variantes

Cambia color y talla y el producto responde al instante.

Componente #89 de la serie de código de [@chris.ramos_dev](https://www.instagram.com/chris.ramos_dev/). React y CSS, sin librerías.

## Uso

```jsx
import { ProductCard } from './ProductCard/ProductCard.jsx'

<ProductCard p={p} v={v} set={set} />
```

## Archivos

- `product.js`: Variantes como datos. Un SVG se tiñe con un solo color: sin fotos por variante.
- `Options.jsx`: Un selector reutilizable. El mismo componente sirve para colores y para tallas.
- `ProductCard.jsx`: Un estado para todo
- `ProductCard.css`: El color se desliza. transition sobre fill anima el cambio de color.

## Por qué así

- **Un objeto de variante.** { color, size } en un solo estado: se manda tal cual al carrito.
- **Componente reutilizable.** Options sirve para color, talla o cualquier opción nueva sin copiar código.
- **aria-pressed.** Indica la opción elegida a lectores de pantalla y también da el estilo.

## En un negocio

Una tienda en línea no necesita una foto por cada combinación: necesita que el cliente vea de inmediato lo que está eligiendo. Las variantes bien modeladas hacen eso y llegan limpias al carrito.

---

¿Lo quieres armado completo para tu negocio? Escríbeme por WhatsApp al 33 1880 6723.
