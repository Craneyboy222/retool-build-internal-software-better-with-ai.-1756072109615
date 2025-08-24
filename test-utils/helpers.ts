import { Pool } from 'pg';

export const clearDatabase = async (pool: Pool) => {
  await pool.query('TRUNCATE TABLE users, projects, components, integrations, analytics RESTART IDENTITY CASCADE');
};