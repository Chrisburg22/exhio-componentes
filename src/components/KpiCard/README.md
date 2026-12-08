# Tarjetas KPI

Número que cuenta, tendencia y mini gráfica en una tarjeta.

Componente #33 de la serie de código de [@chris.ramos_dev](https://www.instagram.com/chris.ramos_dev/). React y CSS, sin librerías.

## Uso

```jsx
import { KpiCard } from './KpiCard/KpiCard.jsx'

<KpiCard label value delta data />
```

## Archivos

- `kpi.js`: Una línea desde los datos. Normaliza al alto y ancho: sirve para cualquier serie.
- `KpiCard.jsx`: Tarjeta con tendencia
- `KpiCard.css`: La línea se dibuja. stroke-dashoffset + pathLength: sin librerías.
- `useCountUp.js`: Un hook de animación. Se cancela el frame al desmontar: sin fugas.

## Por qué así

- **pathLength="1".** Normaliza la longitud del trazo: la animación no depende del tamaño.
- **Ease de salida.** Frena al final: el número "aterriza" en vez de pararse de golpe.
- **Color y flecha.** La tendencia no depende solo del color: la flecha ayuda a quien no distingue colores.

## En un negocio

Muchos dueños de negocio no quieren más datos: quieren saber si van bien o mal en un vistazo. Una tarjeta con la cifra, la tendencia y la línea responde eso en dos segundos.

---

¿Lo quieres armado completo para tu negocio? Escríbeme por WhatsApp al 33 1880 6723.
