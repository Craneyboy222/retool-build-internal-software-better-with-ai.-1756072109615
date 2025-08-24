/* UI configuration */

export const UI_CONFIG = {
  theme: 'light', // Options: 'light', 'dark'
  dateFormat: 'MM/DD/YYYY',
  timeFormat: 'HH:mm:ss',
  locale: 'en-US',
  logging: {
    level: 'info', // Options: 'error', 'warn', 'info', 'debug'
    console: true,
    file: '/var/log/enterprise-app.log'
  }
};