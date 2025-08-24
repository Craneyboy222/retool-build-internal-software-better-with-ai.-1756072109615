/* Event configuration */

export const EVENT_CONFIG = {
  maxListeners: 50,
  errorHandling: {
    logErrors: true,
    sendAlerts: true,
    alertEmail: 'support@enterprise.com'
  },
  auditLog: {
    enabled: true,
    location: '/var/log/enterprise-audit.log'
  }
};