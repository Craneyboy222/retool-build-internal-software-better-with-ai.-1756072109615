import { AuditLog } from '../models/AuditLog';

export const logSecurityEvent = async (userId: string, event: string, details: string) => {
  await AuditLog.create({ userId, event, details, timestamp: new Date() });
};