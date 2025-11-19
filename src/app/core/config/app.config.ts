import { environment } from '../../../environments/environment';

export const APP_CONFIG = {
  apiUrl: environment.apiUrl,
  wsUrl: environment.wsUrl,
  features: environment.features,
  sentry: environment.sentry,
  googleAnalytics: environment.googleAnalytics,
} as const;

