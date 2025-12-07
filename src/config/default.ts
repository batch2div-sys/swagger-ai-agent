import type { IAppConfig } from '../core/types';

export const defaultConfig: IAppConfig = {
  app: {
    port: 3000,
    environment: 'development',
  },
  logging: {
    level: 'debug',
    format: 'json',
  },
  api: {
    baseUrl: 'http://localhost:3000',
  },
};
