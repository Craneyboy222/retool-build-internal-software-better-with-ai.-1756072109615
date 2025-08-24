import { Pool } from 'pg';
import winston from 'winston';

// Configure logging
const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: 'database.log' })
  ]
});

// Configure the database pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

// Generic query function
export async function query(text: string, params: any[]) {
  const start = Date.now();
  try {
    const res = await pool.query(text, params);
    const duration = Date.now() - start;
    logger.info('executed query', { text, duration, rows: res.rowCount });
    return res;
  } catch (err) {
    logger.error('query error', { text, message: err.message });
    throw err;
  }
}

// Transaction management
export async function transaction(queries: Array<{ text: string, params: any[] }>) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    for (const { text, params } of queries) {
      await client.query(text, params);
    }
    await client.query('COMMIT');
  } catch (err) {
    await client.query('ROLLBACK');
    logger.error('transaction error', { message: err.message });
    throw err;
  } finally {
    client.release();
  }
}

// Close pool
export async function closePool() {
  await pool.end();
  logger.info('Database pool closed');
}