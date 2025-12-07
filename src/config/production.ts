import type { IAppConfig } from '../core/types';

export const productionConfig: IAppConfig = {
  app: {
    port: 8080,
    environment: 'production',
  },
  logging: {
    level: 'info',
    format: 'json',
  },
  api: {
    baseUrl: process.env.API_BASE_URL || 'https://api.example.com',
  },
};
