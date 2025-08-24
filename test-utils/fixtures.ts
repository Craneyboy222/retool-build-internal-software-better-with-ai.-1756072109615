import { Pool } from 'pg';

export const insertTestUser = async (pool: Pool) => {
  const res = await pool.query('INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id', ['Test User', 'test@example.com', 'password', 'user']);
  return res.rows[0].id;
};

export const insertTestProject = async (pool: Pool, ownerId: number) => {
  const res = await pool.query('INSERT INTO projects (name, description, owner_id) VALUES ($1, $2, $3) RETURNING id', ['Test Project', 'A test project', ownerId]);
  return res.rows[0].id;
};