import { exec } from 'child_process';

// Backup database
export async function backupDatabase(backupPath: string) {
  const command = `pg_dump ${process.env.DATABASE_URL} -F c -b -v -f ${backupPath}`;
  exec(command, (error, stdout, stderr) => {
    if (error) {
      console.error('Backup failed:', stderr);
    } else {
      console.log('Backup successful:', stdout);
    }
  });
}

// Restore database
export async function restoreDatabase(backupPath: string) {
  const command = `pg_restore -d ${process.env.DATABASE_URL} -v ${backupPath}`;
  exec(command, (error, stdout, stderr) => {
    if (error) {
      console.error('Restore failed:', stderr);
    } else {
      console.log('Restore successful:', stdout);
    }
  });
}