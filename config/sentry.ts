import * as Sentry from '@sentry/react-native';

export const initSentry = () => {
  Sentry.init({
    dsn: process.env.EXPO_PUBLIC_SENTRY_DSN || '',
    tracesSampleRate: process.env.EXPO_PUBLIC_SENTRY_TRACES_SAMPLE_RATE 
      ? parseFloat(process.env.EXPO_PUBLIC_SENTRY_TRACES_SAMPLE_RATE) 
      : 0.1,
    release: process.env.EXPO_PUBLIC_APP_VERSION || '1.0.0',
    environment: process.env.EXPO_PUBLIC_ENV || 'development',
    attachStacktrace: true,
    ignoreErrors: [
      'Network request failed',
      'Failed to fetch',
    ],
    beforeSend(event) {
      if (event.request) {
        delete event.request.cookies;
      }
      return event;
    },
  });
};

export enum LogLevel {
  DEBUG = 'debug',
  INFO = 'info',
  WARNING = 'warning',
  ERROR = 'error',
  FATAL = 'fatal',
}


export enum LogContext {
  AUTH = 'auth',
  PAYMENTS = 'payments',
  ORDERS = 'orders',
  PRODUCTS = 'products',
  CART = 'cart',
  USER = 'user',
  ADMIN = 'admin',
  NOTIFICATIONS = 'notifications',
  API = 'api',
  STORAGE = 'storage',
  NAVIGATION = 'navigation',
}

export interface ILogData {
  context: LogContext;
  action: string;
  level?: LogLevel;
  data?: Record<string, any>;
  error?: Error | null;
  userId?: string;
  timestamp?: Date;
}


export const captureException = (error: Error, context?: Record<string, any>) => {
  Sentry.withScope((scope) => {
    if (context) {
      Object.entries(context).forEach(([key, value]) => {
        scope.setContext(key, value);
      });
    }
    Sentry.captureException(error);
  });
};

export const captureMessage = (
  message: string,
  level: LogLevel = LogLevel.INFO,
  context?: Record<string, any>
) => {
  Sentry.withScope((scope) => {
    if (context) {
      Object.entries(context).forEach(([key, value]) => {
        scope.setContext(key, value);
      });
    }
    scope.setLevel(level as Sentry.SeverityLevel);
    Sentry.captureMessage(message, level as Sentry.SeverityLevel);
  });
};

export const setSentryUser = (userId: string, email?: string, name?: string) => {
  Sentry.setUser({
    id: userId,
    email: email,
    username: name,
  });
};


export const clearSentryUser = () => {
  Sentry.setUser(null);
};

export const addBreadcrumb = (
  message: string,
  category: string,
  data?: Record<string, any>
) => {
  Sentry.addBreadcrumb({
    message,
    category,
    level: 'info',
    data,
    timestamp: Date.now() / 1000,
  });
};
