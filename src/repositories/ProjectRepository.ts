import { Pool } from 'pg';
import { Project } from '../models/Project';
import { BaseRepository } from './BaseRepository';

export class ProjectRepository extends BaseRepository<Project> {
  constructor(pool: Pool) {
    super(pool, 'projects');
  }

  async findByOwner(ownerId: string): Promise<Project[]> {
    try {
      const result = await this.pool.query('SELECT * FROM projects WHERE owner_id = $1', [ownerId]);
      return result.rows;
    } catch (error) {
      console.error('Error finding projects by owner:', error);
      throw error;
    }
  }
}