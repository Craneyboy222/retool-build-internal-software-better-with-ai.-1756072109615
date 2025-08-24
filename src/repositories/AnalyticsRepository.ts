import { Pool } from 'pg';
import { Analytics } from '../models/Analytics';
import { BaseRepository } from './BaseRepository';

export class AnalyticsRepository extends BaseRepository<Analytics> {
  constructor(pool: Pool) {
    super(pool, 'analytics');
  }

  async findByProject(projectId: string): Promise<Analytics[]> {
    try {
      const result = await this.pool.query('SELECT * FROM analytics WHERE project_id = $1', [projectId]);
      return result.rows;
    } catch (error) {
      console.error('Error finding analytics by project:', error);
      throw error;
    }
  }
}