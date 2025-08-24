import { execSync } from 'child_process';

beforeAll(() => {
  execSync('npm run db:migrate');
});

afterAll(() => {
  execSync('npm run db:reset');
});