import type { IAppConfig } from '../core/types';

export const developmentConfig: IAppConfig = {
  app: {
    port: 3000,
    environment: 'development',
  },
  logging: {
    level: 'debug',
    format: 'simple',
  },
  api: {
    baseUrl: 'http://localhost:3000',
  },
};
