import { loadEnv, getEnv, getEnvAsInt } from './env';
import { defaultConfig } from '../config/default';
import { developmentConfig } from '../config/development';
import { productionConfig } from '../config/production';
import { testConfig } from '../config/test.config';
import type { IAppConfig } from './types';

/**
 * Load and merge configuration from environment and config files.
 */
export function loadConfig(): IAppConfig {
  loadEnv();

  const nodeEnv = getEnv('NODE_ENV', 'development');
  const port = getEnvAsInt('PORT', 3000);
  const logLevel = getEnv('LOG_LEVEL', 'debug');

  let envConfig: IAppConfig;
  switch (nodeEnv) {
    case 'production':
      envConfig = productionConfig;
      break;
    case 'test':
      envConfig = testConfig;
      break;
    case 'development':
    default:
      envConfig = developmentConfig;
      break;
  }

  const config: IAppConfig = {
    ...envConfig,
    app: {
      ...envConfig.app,
      port,
      environment: (nodeEnv as any),
    },
    logging: {
      ...envConfig.logging,
      level: logLevel,
    },
  };

  return config;
}

// Export a singleton config instance
export const appConfig = loadConfig();
