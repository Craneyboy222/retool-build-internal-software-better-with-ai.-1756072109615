import { exec } from 'child_process';

export class BackupService {
  public static backupDatabase(): void {
    const backupCommand = 'pg_dump $DATABASE_URL > backup.sql';
    exec(backupCommand, (error, stdout, stderr) => {
      if (error) {
        console.error('Error backing up database:', stderr);
      } else {
        console.log('Database backup successful:', stdout);
      }
    });
  }
}
