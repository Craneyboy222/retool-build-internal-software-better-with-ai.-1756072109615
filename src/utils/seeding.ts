import { query } from './database';

// Seed database
export async function seedDatabase(seedData: any[]) {
  try {
    for (const data of seedData) {
      await query(data.text, data.params);
    }
    console.log('Database seeded successfully');
  } catch (error) {
    console.error('Seeding failed:', error);
  }
}