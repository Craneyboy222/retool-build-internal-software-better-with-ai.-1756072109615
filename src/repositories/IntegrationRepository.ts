import { Pool } from 'pg';
import { Integration } from '../models/Integration';
import { BaseRepository } from './BaseRepository';

export class IntegrationRepository extends BaseRepository<Integration> {
  constructor(pool: Pool) {
    super(pool, 'integrations');
  }

  async findByProject(projectId: string): Promise<Integration[]> {
    try {
      const result = await this.pool.query('SELECT * FROM integrations WHERE project_id = $1', [projectId]);
      return result.rows;
    } catch (error) {
      console.error('Error finding integrations by project:', error);
      throw error;
    }
  }
}