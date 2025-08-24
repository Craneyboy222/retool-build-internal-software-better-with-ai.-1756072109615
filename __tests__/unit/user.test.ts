
import { getUserById, updateUser } from '../services/user';
import { testRequest, testResponse } from '../test-utils/tests';

describe('User Service', () => {
  it('should retrieve a user by ID', async () => {
    const req = testRequest({ params: { id: '1' } });
    const res = testResponse();
    await getUserById(req, res);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ id: 1, email: expect.any(String) }));
  });

  it('should update a user', async () => {
    const req = testRequest({ params: { id: '1' }, body: { name: 'Updated Name' } });
    const res = testResponse();
    await updateUser(req, res);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ id: 1, name: 'Updated Name' }));
  });
});
