import { DatabaseService } from './DatabaseService';

export class SeedingService {
  private dbService: DatabaseService;

  constructor() {
    this.dbService = new DatabaseService();
  }

  public async seedDatabase(): Promise<void> {
    const seeds = [
      "INSERT INTO users (name, email, password, role) VALUES ('Admin', 'admin@example.com', 'hashedpassword', 'admin');",
      // Add more seed data here
    ];

    for (const seed of seeds) {
      try {
        await this.dbService.query(seed);
        console.log('Seed data inserted:', seed);
      } catch (err) {
        console.error('Seeding error:', err);
      }
    }
  }
}
