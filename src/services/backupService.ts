import schedule from 'node-schedule';
import { exec } from 'child_process';

export const scheduleBackup = () => {
  schedule.scheduleJob('0 0 * * *', () => { // Every day at midnight
    exec('pg_dump mydatabase > backup.sql', (error, stdout, stderr) => {
      if (error) {
        console.error('Backup error:', error);
      } else {
        console.log('Backup successful:', stdout);
      }
    });
  });
};