
import request from 'supertest';
import app from '../../app';

describe('User Integration', () => {
  it('should update user data', async () => {
    const loginRes = await request(app)
      .post('/api/auth/login')
      .send({ email: 'integration@example.com', password: 'password123' });
    const token = loginRes.body.token;

    const updateRes = await request(app)
      .put('/api/users/1')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Updated Name' });
    expect(updateRes.statusCode).toEqual(200);
    expect(updateRes.body).toHaveProperty('name', 'Updated Name');
  });
});
