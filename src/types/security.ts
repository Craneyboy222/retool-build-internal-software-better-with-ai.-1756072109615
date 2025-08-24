export interface IAuditLog {
  userId: string;
  event: string;
  details: string;
  timestamp: Date;
}