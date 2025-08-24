
import request from 'supertest';
import app from '../app';

describe('API Endpoints', () => {
  it('should create a new project', async () => {
    const res = await request(app)
      .post('/api/projects')
      .send({ name: 'New Project' });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('id');
  });

  it('should retrieve projects', async () => {
    const res = await request(app).get('/api/projects');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toBeInstanceOf(Array);
  });

  it('should delete a project', async () => {
    const res = await request(app).delete('/api/projects/1');
    expect(res.statusCode).toEqual(204);
  });
});
