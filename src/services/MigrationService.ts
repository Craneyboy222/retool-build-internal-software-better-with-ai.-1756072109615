import { DatabaseService } from './DatabaseService';
import { migrations } from '../lib/migrations';

export class MigrationService {
  private dbService: DatabaseService;

  constructor() {
    this.dbService = new DatabaseService();
  }

  public async runMigrations(): Promise<void> {
    for (const migration of migrations) {
      try {
        await this.dbService.query(migration);
        console.log('Migration applied:', migration);
      } catch (err) {
        console.error('Migration error:', err);
      }
    }
  }
}
