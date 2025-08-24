import { Pool } from 'pg';
import { getUserById, createProject, getAllProjects } from '../src/database';

describe('Database Unit Tests', () => {
  let pool: Pool;

  beforeAll(() => {
    pool = new Pool({ connectionString: process.env.DATABASE_URL });
  });

  afterAll(async () => {
    await pool.end();
  });

  test('getUserById should return user data for valid id', async () => {
    const user = await getUserById(pool, 1);
    expect(user).toHaveProperty('id', 1);
    expect(user).toHaveProperty('name');
  });

  test('createProject should insert a project and return its id', async () => {
    const projectId = await createProject(pool, { name: 'Test Project', description: 'Description', ownerId: 1 });
    expect(projectId).toBeGreaterThan(0);
  });

  test('getAllProjects should return an array of projects', async () => {
    const projects = await getAllProjects(pool);
    expect(Array.isArray(projects)).toBe(true);
  });
});