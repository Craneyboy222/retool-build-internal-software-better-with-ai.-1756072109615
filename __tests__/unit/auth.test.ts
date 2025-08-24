
import { login, register } from '../services/auth';
import { testRequest, testResponse } from '../test-utils/tests';

describe('Authentication Service', () => {
  it('should log in a user with correct credentials', async () => {
    const req = testRequest({ body: { email: 'test@example.com', password: 'password123' } });
    const res = testResponse();
    await login(req, res);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ token: expect.any(String) }));
  });

  it('should not log in a user with incorrect credentials', async () => {
    const req = testRequest({ body: { email: 'test@example.com', password: 'wrongpassword' } });
    const res = testResponse();
    await login(req, res);
    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ error: 'Invalid credentials' }));
  });

  it('should register a new user', async () => {
    const req = testRequest({ body: { email: 'newuser@example.com', password: 'password123' } });
    const res = testResponse();
    await register(req, res);
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ id: expect.any(Number), email: 'newuser@example.com' }));
  });
});
