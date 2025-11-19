export const environment = {
  production: true,
  apiUrl: 'https://api.mflow.com/api',
  wsUrl: 'wss://api.mflow.com',
  
  features: {
    analytics: true,
    notifications: true,
    darkMode: true
  },
  
  sentry: {
    dsn: process.env['SENTRY_DSN'] || '',
    environment: 'production'
  },
  
  googleAnalytics: {
    trackingId: process.env['GA_TRACKING_ID'] || ''
  }
};

