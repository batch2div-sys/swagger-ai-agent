/**
 * Global application types and interfaces.
 */

export interface IAppConfig {
  app: {
    port: number;
    environment: 'development' | 'production' | 'test';
  };
  logging: {
    level: string;
    format: string;
  };
  api: {
    baseUrl: string;
  };
}

export interface IErrorResponse {
  error: string;
  message: string;
  statusCode: number;
  timestamp: string;
}

export interface IHealthResponse {
  status: 'ok' | 'error';
  timestamp: string;
  uptime?: number;
}
