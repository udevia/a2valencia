import { Pool } from 'pg';

// Utilizando variables de entorno para la configuración
// Se asume DATABASE_URL o variables separadas (PGUSER, PGPASSWORD, PGHOST, etc.)
const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://a2_user:a2_password@localhost:5432/a2_valencia',
});

export const query = (text: string, params?: any[]) => pool.query(text, params);
export default pool;
