/* Connection pool configuration */

export const CONNECTION_POOL_CONFIG = {
  max: 50, // Maximum number of connections
  min: 5, // Minimum number of connections
  idleTimeoutMillis: 30000, // Time before an idle connection is closed
  connectionTimeoutMillis: 2000, // Time to wait for a connection to be established
  testOnBorrow: true // Test connections before borrowing
};