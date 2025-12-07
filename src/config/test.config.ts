import type { IAppConfig } from '../core/types';

export const testConfig: IAppConfig = {
  app: {
    port: 3001,
    environment: 'test',
  },
  logging: {
    level: 'error',
    format: 'simple',
  },
  api: {
    baseUrl: 'http://localhost:3001',
  },
};
