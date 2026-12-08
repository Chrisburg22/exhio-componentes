# Cotizador al instante

El total se recalcula con cada clic, sin botón de calcular.

Componente #18 de la serie de código de [@chris.ramos_dev](https://www.instagram.com/chris.ramos_dev/). React y CSS, sin librerías.

## Uso

```jsx
import { Quote } from './Quote/Quote.jsx'

<Quote items={items} qty={qty} />
```

## Archivos

- `calc.js`: Un total derivado. El total no se guarda: se calcula cada vez desde la lista.
- `Quote.jsx`: Lista, cantidades y total
- `Quote.css`: Rejilla alineada. grid-template-columns mantiene alineados los números.
- `useQuote.js`: Un hook con límites. clamp evita cantidades negativas o absurdas.

## Por qué así

- **Dinero con Intl.** Intl.NumberFormat da el formato mexicano ($1,234.00) sin librerías.
- **Estado mínimo.** Se guardan las cantidades; el total siempre sale de ahí.
- **Cantidad con límites.** clamp(0–99) evita valores que rompan la cotización.

## En un negocio

Cotizar por mensaje consume horas: ir y venir con cantidades y totales. Un formulario que calcula al instante le ahorra tiempo al cliente y a quien cotiza, y deja el pedido listo.

---

¿Lo quieres armado completo para tu negocio? Escríbeme por WhatsApp al 33 1880 6723.
