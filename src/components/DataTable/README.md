# Tabla ordenable

Haz clic en la columna y las filas se reacomodan con animación.

Componente #23 de la serie de código de [@chris.ramos_dev](https://www.instagram.com/chris.ramos_dev/). React y CSS, sin librerías.

## Uso

```jsx
import { DataTable } from './DataTable/DataTable.jsx'

<DataTable rows={rows} sort={sort} />
```

## Archivos

- `sort.js`: Ordena texto y números. localeCompare con "es" respeta acentos y la ñ.
- `DataTable.jsx`: La posición es un dato
- `DataTable.css`: Se anima con top. Las filas conservan su key: el navegador interpola.
- `useSort.js`: Clic y cambia el sentido. Mismo clic: invierte. Otra columna: empieza ascendente.

## Por qué así

- **Key estable por fila.** React no recrea las filas: solo cambia su posición y CSS la anima.
- **Comparador con locale.** Ordenar con "es" evita que la Ñ o los acentos queden al final.
- **Copia antes de ordenar.** [...rows].sort() no muta el arreglo original que viene de la API.

## En un negocio

Una tabla donde puedes ordenar por monto o por cliente cambia cómo se revisa un negocio: dejas de buscar y empiezas a decidir. Es una pieza que casi todo sistema a la medida necesita.

---

¿Lo quieres armado completo para tu negocio? Escríbeme por WhatsApp al 33 1880 6723.
