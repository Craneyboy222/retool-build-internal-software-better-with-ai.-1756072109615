import { query } from './database';

// Run a migration
export async function runMigration(migrationSql: string) {
  try {
    await query(migrationSql, []);
    console.log('Migration executed successfully');
  } catch (error) {
    console.error('Migration failed:', error);
  }
}

// List migrations
export async function listMigrations() {
  try {
    const res = await query('SELECT * FROM migrations ORDER BY id', []);
    return res.rows;
  } catch (error) {
    console.error('Failed to list migrations:', error);
    throw error;
  }
}