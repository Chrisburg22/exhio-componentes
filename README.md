# EXHIO · Componentes

El código completo de los carruseles de [@chris.ramos_dev](https://www.instagram.com/chris.ramos_dev/): componentes de React y CSS sin librerías, y piezas de API con Node y Postgres. Los datos de los demos son de ejemplo ilustrativo.

## Índice

| # | Componente | Palabra en Instagram | Carpeta |
|---|---|---|---|
| 01 | Order Tracker | CODE | [src/components/OrderTracker](src/components/OrderTracker) |
| 02 | Tablero Kanban | KANBAN | [src/components/Kanban](src/components/Kanban) |
| 09 | Línea de tiempo orbital | ORBITA | [src/components/OrbitTimeline](src/components/OrbitTimeline) |
| 16 | Código OTP de 6 dígitos | OTP | [src/components/OtpInput](src/components/OtpInput) |
| 18 | Cotizador al instante | COTIZA | [src/components/Quote](src/components/Quote) |
| 23 | Tabla ordenable | TABLA | [src/components/DataTable](src/components/DataTable) |
| 33 | Tarjetas KPI | KPI | [src/components/KpiCard](src/components/KpiCard) |
| 45 | Menú de comandos | CMD | [src/components/CommandMenu](src/components/CommandMenu) |
| 53 | Toast con deshacer | UNDO | [src/components/Toast](src/components/Toast) |
| 63 | Botón con brillo | BOTON | [src/components/ShimmerButton](src/components/ShimmerButton) |
| 78 | Medidor de contraseña | CLAVE | [src/components/StrengthMeter](src/components/StrengthMeter) |
| 83 | Horarios de citas | CITA | [src/components/Slots](src/components/Slots) |
| 89 | Tarjeta con variantes | TIENDA | [src/components/ProductCard](src/components/ProductCard) |
| 95 | Chat con "escribiendo…" | CHAT | [src/components/Chat](src/components/Chat) |
| API 01 | Crear un pedido (Node, zod, Postgres) | API | [src/api/pedidos](src/api/pedidos) |

## Uso

```bash
npm install
npm run storybook   # Storybook en http://localhost:6007
npm run dev         # Catálogo en http://localhost:5173
npm run build       # Compila el catálogo
```

## Estructura

- `src/components/<Nombre>/`: cada componente con su CSS, su hook y su `*.stories.jsx`.
- `src/api/<tema>/`: código de servidor y SQL de los posts de API (se muestran en el catálogo; no se ejecutan aquí).
- `src/catalog/registry.js`: lista de piezas del catálogo. Para agregar una, suma un objeto.

## Nueva pieza

1. Crea la carpeta y los archivos.
2. Si es visual, agrega `Nombre.stories.jsx`.
3. Agrégala a `registry.js`.
4. Genera el carrusel desde la carpeta `exhio-instagram/serie-codigo`.

## Licencia

MIT. Úsalo en tus proyectos. Si te sirvió, sígueme en Instagram.

¿Necesitas un sistema a la medida para tu negocio? WhatsApp 33 1880 6723.
