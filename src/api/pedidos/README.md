# API · Crear un pedido

`POST /orders` con Express, validación con zod y Postgres.

- `schema.sql`: tabla `orders` con CHECK de estados e índice por estado y fecha.
- `server.js`: valida la entrada y usa consultas parametrizadas.
- `db.js`: conexión con `DATABASE_URL`.

```bash
npm i express zod pg
psql "$DATABASE_URL" -f schema.sql
node server.js
```
