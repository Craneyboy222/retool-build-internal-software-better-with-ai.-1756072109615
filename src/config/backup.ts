/* Backup configuration */

export const BACKUP_CONFIG = {
  frequency: 'daily', // Options: 'hourly', 'daily', 'weekly'
  retentionPeriod: 30, // In days
  storageLocation: 's3://enterprise-backups',
  encryption: true,
  notification: {
    email: 'admin@enterprise.com',
    onFailure: true
  }
};