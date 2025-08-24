import { seedDatabase } from '../utils/seeding';

export async function runSeeding() {
  try {
    const seedData = [
      { text: 'INSERT INTO users (id, name, email, password, role) VALUES ($1, $2, $3, $4, $5)', params: ['1', 'Admin', 'admin@example.com', 'hashedpassword', 'admin'] },
      { text: 'INSERT INTO projects (id, name, description, owner_id) VALUES ($1, $2, $3, $4)', params: ['1', 'Sample Project', 'A sample project description', '1'] }
    ];
    await seedDatabase(seedData);
  } catch (error) {
    console.error('Seeding execution failed:', error);
  }
}