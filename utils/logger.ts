import * as Sentry from '@sentry/react-native';
import { LogLevel, LogContext, ILogData, addBreadcrumb } from '@/config/sentry';

class Logger {
  private context: LogContext = LogContext.API;

  setContext(context: LogContext) {
    this.context = context;
  }

  debug(action: string, data?: Record<string, any>) {
    this.log({
      context: this.context,
      action,
      level: LogLevel.DEBUG,
      data,
    });
  }

  info(action: string, data?: Record<string, any>) {
    this.log({
      context: this.context,
      action,
      level: LogLevel.INFO,
      data,
    });
  }

  warn(action: string, data?: Record<string, any>) {
    this.log({
      context: this.context,
      action,
      level: LogLevel.WARNING,
      data,
    });
  }

  error(action: string, error?: Error | null, data?: Record<string, any>) {
    this.log({
      context: this.context,
      action,
      level: LogLevel.ERROR,
      error,
      data,
    });
  }

  fatal(action: string, error?: Error | null, data?: Record<string, any>) {
    this.log({
      context: this.context,
      action,
      level: LogLevel.FATAL,
      error,
      data,
    });
  }

  private log(logData: ILogData) {
    const {
      context,
      action,
      level = LogLevel.INFO,
      data,
      error,
      userId,
      timestamp = new Date(),
    } = logData;
    
    const message = `[${context.toUpperCase()}] ${action}`;
    const fullMessage = `${timestamp.toISOString()} - ${message}`;
    
    if (__DEV__) {
      const consoleMethod = this.getConsoleMethod(level);
      console[consoleMethod](fullMessage, data || '');
    }
    
    addBreadcrumb(message, context, {
      level,
      data,
      userId,
      timestamp: timestamp.getTime(),
    });
    
    if (error) {      
      Sentry.withScope((scope) => {
        scope.setContext(context, {
          action,
          ...data,
        });
        if (userId) {
          scope.setUser({ id: userId });
        }
        scope.setLevel(level as Sentry.SeverityLevel);
        Sentry.captureException(error);
      });
    } else if (level === LogLevel.WARNING || level === LogLevel.ERROR || level === LogLevel.FATAL) {      
      Sentry.withScope((scope) => {
        scope.setContext(context, {
          action,
          ...data,
        });
        if (userId) {
          scope.setUser({ id: userId });
        }
        scope.setLevel(level as Sentry.SeverityLevel);
        Sentry.captureMessage(message, level as Sentry.SeverityLevel);
      });
    }
  }

  private getConsoleMethod(level: LogLevel): 'log' | 'debug' | 'info' | 'warn' | 'error' {
    switch (level) {
      case LogLevel.DEBUG:
        return 'debug';
      case LogLevel.INFO:
        return 'info';
      case LogLevel.WARNING:
        return 'warn';
      case LogLevel.ERROR:
      case LogLevel.FATAL:
        return 'error';
      default:
        return 'log';
    }
  }

  logApiCall(
    endpoint: string,
    method: string,
    status?: number,
    duration?: number,
    error?: Error | null
  ) {
    const action = `${method} ${endpoint}`;
    const data = {
      endpoint,
      method,
      status,
      duration: duration ? `${duration}ms` : undefined,
    };

    if (error) {
      this.error(action, error, data);
    } else if (!status || status >= 400) {
      this.warn(action, data);
    } else {
      this.debug(action, data);
    }
  }

  logPayment(
    action: string,
    amount: number,
    currency: string,
    status: 'pending' | 'completed' | 'failed',
    userId?: string,
    metadata?: Record<string, any>
  ) {
    const logAction = `Payment ${action}`;
    const data = {
      amount,
      currency,
      status,
      ...metadata,
    };

    if (status === 'failed') {
      this.error(logAction, undefined, data);
    } else {
      this.info(logAction, data);
    }
  }

  logOrder(
    action: string,
    orderId: string,
    status: string,
    userId?: string,
    metadata?: Record<string, any>
  ) {
    const logAction = `Order ${action}`;
    const data = {
      orderId,
      status,
      ...metadata,
    };

    this.info(logAction, data);
  }

  logAuth(
    action: string,
    success: boolean,
    userId?: string,
    error?: Error | null,
    metadata?: Record<string, any>
  ) {
    const logAction = `Auth ${action}`;
    const data = {
      success,
      userId,
      ...metadata,
    };

    if (!success && error) {
      this.error(logAction, error, data);
    } else if (!success) {
      this.warn(logAction, data);
    } else {
      this.info(logAction, data);
    }
  }

  logPerformance(
    operation: string,
    duration: number,
    metadata?: Record<string, any>
  ) {
    const threshold = 1000; // ms
    const level = duration > threshold ? LogLevel.WARNING : LogLevel.DEBUG;
    const data = {
      operation,
      duration: `${duration}ms`,
      slow: duration > threshold,
      ...metadata,
    };

    this.log({
      context: LogContext.API,
      action: `Performance: ${operation}`,
      level,
      data,
    });
  }
}

export const logger = new Logger();

export const logAuth = {
  setContext: () => logger.setContext(LogContext.AUTH),
  debug: (action: string, data?: Record<string, any>) => {
    logger.setContext(LogContext.AUTH);
    logger.debug(action, data);
  },
  info: (action: string, data?: Record<string, any>) => {
    logger.setContext(LogContext.AUTH);
    logger.info(action, data);
  },
  warn: (action: string, data?: Record<string, any>) => {
    logger.setContext(LogContext.AUTH);
    logger.warn(action, data);
  },
  error: (action: string, error?: Error | null, data?: Record<string, any>) => {
    logger.setContext(LogContext.AUTH);
    logger.error(action, error, data);
  },
};

export const logPayments = {
  setContext: () => logger.setContext(LogContext.PAYMENTS),
  info: (action: string, data?: Record<string, any>) => {
    logger.setContext(LogContext.PAYMENTS);
    logger.info(action, data);
  },
  error: (action: string, error?: Error | null, data?: Record<string, any>) => {
    logger.setContext(LogContext.PAYMENTS);
    logger.error(action, error, data);
  },
  logPayment: (
    action: string,
    amount: number,
    currency: string,
    status: 'pending' | 'completed' | 'failed',
    userId?: string,
    metadata?: Record<string, any>
  ) => {
    logger.setContext(LogContext.PAYMENTS);
    logger.logPayment(action, amount, currency, status, userId, metadata);
  },
};

export const logOrders = {
  setContext: () => logger.setContext(LogContext.ORDERS),
  info: (action: string, data?: Record<string, any>) => {
    logger.setContext(LogContext.ORDERS);
    logger.info(action, data);
  },
  error: (action: string, error?: Error | null, data?: Record<string, any>) => {
    logger.setContext(LogContext.ORDERS);
    logger.error(action, error, data);
  },
  logOrder: (
    action: string,
    orderId: string,
    status: string,
    userId?: string,
    metadata?: Record<string, any>
  ) => {
    logger.setContext(LogContext.ORDERS);
    logger.logOrder(action, orderId, status, userId, metadata);
  },
};

export const logApi = {
  setContext: () => logger.setContext(LogContext.API),
  logApiCall: (
    endpoint: string,
    method: string,
    status?: number,
    duration?: number,
    error?: Error | null
  ) => {
    logger.setContext(LogContext.API);
    logger.logApiCall(endpoint, method, status, duration, error);
  },
};

export { LogContext, ILogData, LogLevel } from '@/config/sentry';
