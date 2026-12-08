import pg from 'pg'

// Lee la conexión de la variable de entorno DATABASE_URL.
export const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL })
