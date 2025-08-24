import { Pool } from 'pg';
import { Component } from '../models/Component';
import { BaseRepository } from './BaseRepository';

export class ComponentsRepository extends BaseRepository<Component> {
  constructor(pool: Pool) {
    super(pool, 'components');
  }

  async findByProject(projectId: string): Promise<Component[]> {
    try {
      const result = await this.pool.query('SELECT * FROM components WHERE project_id = $1', [projectId]);
      return result.rows;
    } catch (error) {
      console.error('Error finding components by project:', error);
      throw error;
    }
  }
}