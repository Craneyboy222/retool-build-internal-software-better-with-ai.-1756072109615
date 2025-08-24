import { Pool } from 'pg';

export abstract class BaseRepository<T> {
  protected pool: Pool;
  protected table: string;

  constructor(pool: Pool, table: string) {
    this.pool = pool;
    this.table = table;
  }

  async findById(id: string): Promise<T | null> {
    try {
      const result = await this.pool.query(`SELECT * FROM ${this.table} WHERE id = $1`, [id]);
      if (result.rows.length) {
        return result.rows[0];
      }
      return null;
    } catch (error) {
      console.error(`Error finding by ID in table ${this.table}:`, error);
      throw error;
    }
  }

  async create(data: Partial<T>): Promise<T> {
    try {
      const keys = Object.keys(data);
      const values = Object.values(data);
      const result = await this.pool.query(
        `INSERT INTO ${this.table} (${keys.join(', ')}) VALUES (${keys.map((_, i) => `$${i + 1}`).join(', ')}) RETURNING *`,
        values
      );
      return result.rows[0];
    } catch (error) {
      console.error(`Error creating in table ${this.table}:`, error);
      throw error;
    }
  }

  async update(id: string, data: Partial<T>): Promise<T> {
    try {
      const keys = Object.keys(data);
      const values = Object.values(data);
      const setQuery = keys.map((key, i) => `${key} = $${i + 2}`).join(', ');
      const result = await this.pool.query(
        `UPDATE ${this.table} SET ${setQuery} WHERE id = $1 RETURNING *`,
        [id, ...values]
      );
      return result.rows[0];
    } catch (error) {
      console.error(`Error updating in table ${this.table}:`, error);
      throw error;
    }
  }

  async delete(id: string): Promise<void> {
    try {
      await this.pool.query(`DELETE FROM ${this.table} WHERE id = $1`, [id]);
    } catch (error) {
      console.error(`Error deleting from table ${this.table}:`, error);
      throw error;
    }
  }
}