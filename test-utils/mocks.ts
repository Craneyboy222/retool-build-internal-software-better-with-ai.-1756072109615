import { rest } from 'msw';
import { setupServer } from 'msw/node';

const server = setupServer(
  rest.post('/api/auth/login', (req, res, ctx) => {
    return res(ctx.json({ token: 'fake-jwt-token', user: { id: 1, name: 'Test User' } }));
  }),
  rest.post('/api/auth/register', (req, res, ctx) => {
    return res(ctx.status(201), ctx.json({ message: 'User registered successfully' }));
  }),
);

export const setuptestServer = () => {
  server.listen({ onUnhandledRequest: 'bypass' });
};

export const teardowntestServer = () => {
  server.close();
};