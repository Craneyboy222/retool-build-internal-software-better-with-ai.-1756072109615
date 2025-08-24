import supertest from 'supertest';
import app from '../src/app';

describe('Database Integration Tests', () => {
  test('GET /api/projects should return all projects', async () => {
    const response = await supertest(app).get('/api/projects');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  test('POST /api/projects should create a new project', async () => {
    const response = await supertest(app)
      .post('/api/projects')
      .send({ name: 'New Project', description: 'A new project', ownerId: 1 });
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
  });
});