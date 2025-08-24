import { Pool, PoolConfig } from 'pg';

export class ConnectionPoolService {
  private static pool: Pool;

  public static initialize(config: PoolConfig): void {
    if (!ConnectionPoolService.pool) {
      ConnectionPoolService.pool = new Pool(config);
    }
  }

  public static getPool(): Pool {
    if (!ConnectionPoolService.pool) {
      throw new Error('Connection pool not initialized.');
    }
    return ConnectionPoolService.pool;
  }
}
