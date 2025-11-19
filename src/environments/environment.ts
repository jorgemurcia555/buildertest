export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api',
  wsUrl: 'ws://localhost:3000',
  
  // Feature flags
  features: {
    analytics: true,
    notifications: true,
    darkMode: true
  },
  
  // Third party keys (usar variables de entorno en producción)
  sentry: {
    dsn: '',
    environment: 'development'
  },
  
  googleAnalytics: {
    trackingId: ''
  }
};

