import { Pool } from 'pg';

const pool = new Pool({
  max: 20,
  connectionTimeoutMillis: 0,
  idleTimeoutMillis: 30000,
});

export function query(text: string, params?: any[]): Promise<any> {
  return pool.query(text, params);
}

export async function closePool(): Promise<void> {
  await pool.end();
}