import { ERRORS } from "@/constants/errors/errorList";
import { isAxiosError, AxiosError } from "axios";
import { logger, LogLevel, LogContext } from '@/utils/logger';
import * as Sentry from '@sentry/react-native';

type TError = {
  message: string;
  code: string;
  status: number;
  statusMessage: string;
};

type TApiError = TError & {
  error: {
    code: string;
  };
};


export class AppError extends Error {
  constructor(
    public code: string,
    public message: string,
    public statusCode?: number,
    public originalError?: Error
  ) {
    super(message);
    this.name = 'AppError';
    Error.captureStackTrace(this, this.constructor);
  }
}


export const formatError = (error: unknown): TError => {
  if (isAxiosError(error)) {
    if (error.status === 422) {
      return {
        code: ERRORS.UNPROCESSABLE_ENTITY.code,
        message: ERRORS.UNPROCESSABLE_ENTITY.message,
        status: 422,
        statusMessage: "",
      };
    }
    const formattedError = {
      code: (error.response?.data as TApiError)?.error?.code || "",
      message: (error.response?.data as TApiError)?.statusMessage || "",
      status: (error.response?.data as TApiError)?.status || error.status || 0,
      statusMessage: (error.response?.data as TApiError)?.statusMessage || "",
    };
    return formattedError;
  }

  return {
    code: "UNKNOWN",
    message: (error as Error).message,
    status: 0,
    statusMessage: "",
  };
};


export const handleApiError = (error: AxiosError, context: LogContext = LogContext.API): AppError => {
  const status = error.response?.status;
  const endpoint = error.config?.url || 'unknown';
  const method = error.config?.method?.toUpperCase() || 'UNKNOWN';

  let message = `${method} ${endpoint} failed`;
  let code = 'API_ERROR';
  
  if (status === 401) {
    code = 'UNAUTHORIZED';
    message = 'Sesión expirada, por favor inicia sesión nuevamente';
  } else if (status === 403) {
    code = 'FORBIDDEN';
    message = 'No tienes permiso para realizar esta acción';
  } else if (status === 404) {
    code = 'NOT_FOUND';
    message = 'El recurso solicitado no fue encontrado';
  } else if (status === 422) {
    code = 'VALIDATION_ERROR';
    message = 'Los datos proporcionados no son válidos';
  } else if (status && status >= 500) {
    code = 'SERVER_ERROR';
    message = 'Error del servidor, por favor intenta más tarde';
  } else if (!error.response) {
    code = 'NETWORK_ERROR';
    message = 'Error de conexión, verifica tu internet';
  }

  logger.setContext(context);
  logger.error(message, error, {
    status,
    endpoint,
    method,
    code,
  });

  return new AppError(code, message, status, error);
};


export const handleError = (
  error: any,
  context: LogContext = LogContext.API,
  action: string = 'Unknown action'
): AppError => {
  if (error instanceof AxiosError) {
    return handleApiError(error, context);
  }

  if (error instanceof AppError) {
    return error;
  }

  const message = error?.message || 'Ocurrió un error inesperado';
  const code = error?.code || 'UNKNOWN_ERROR';

  logger.setContext(context);
  logger.error(`${action}: ${message}`, error, { code });

  return new AppError(code, message, undefined, error);
};

export const setupGlobalErrorHandler = () => {  
  if (typeof window !== 'undefined') {
    window.addEventListener('unhandledrejection', (event) => {
      logger.setContext(LogContext.API);
      logger.fatal('Unhandled promise rejection', event.reason);
      Sentry.captureException(event.reason);
    });
  }
  
  const originalError = console.error;
  console.error = (...args: any[]) => {
    originalError(...args);
    
    if (
      args[0] &&
      typeof args[0] === 'string' &&
      (args[0].includes('Error:') || args[0].includes('Warning:'))
    ) {
      const errorMessage = args[0];
      const error = new Error(errorMessage);

      logger.setContext(LogContext.API);
      logger.error('Console error detected', error, { args });
      
      if (errorMessage.includes('Error:')) {
        Sentry.captureException(error);
      }
    }
  };
};


export interface IErrorResponse {
  code: string;
  message: string;
  statusCode?: number;
  isNetworkError: boolean;
  isAuthError: boolean;
  isValidationError: boolean;
}


export const formatErrorResponse = (error: AppError): IErrorResponse => {
  return {
    code: error.code,
    message: error.message,
    statusCode: error.statusCode,
    isNetworkError: error.code === 'NETWORK_ERROR',
    isAuthError: error.code === 'UNAUTHORIZED',
    isValidationError: error.code === 'VALIDATION_ERROR',
  };
};


export const retryWithBackoff = async <T>(
  fn: () => Promise<T>,
  maxRetries: number = 3,
  delayMs: number = 1000
): Promise<T> => {
  let lastError: Error | null = null;

  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error as Error;
      if (i < maxRetries - 1) {
        const delay = delayMs * Math.pow(2, i);
        await new Promise((resolve) => setTimeout(resolve, delay));
        logger.debug(`Retry attempt ${i + 1} of ${maxRetries}`, { error: lastError.message });
      }
    }
  }

  throw lastError || new Error('Max retries exceeded');
};

