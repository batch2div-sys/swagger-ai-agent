import dotenv from 'dotenv';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Load environment variables from .env.{NODE_ENV} file.
 * Falls back to .env if environment-specific file doesn't exist.
 */
export function loadEnv(): void {
  const nodeEnv = process.env.NODE_ENV || 'development';
  const envFilePath = path.resolve(process.cwd(), `.env.${nodeEnv}`);
  const fallbackEnvFilePath = path.resolve(process.cwd(), '.env');

  if (fs.existsSync(envFilePath)) {
    dotenv.config({ path: envFilePath });
  } else if (fs.existsSync(fallbackEnvFilePath)) {
    dotenv.config({ path: fallbackEnvFilePath });
  }
}

/**
 * Get an environment variable with optional default value.
 */
export function getEnv(key: string, defaultValue?: string): string {
  const value = process.env[key];
  if (!value && defaultValue === undefined) {
    throw new Error(`Environment variable ${key} is not set`);
  }
  return value || defaultValue || '';
}

/**
 * Get an integer environment variable.
 */
export function getEnvAsInt(key: string, defaultValue?: number): number {
  const value = getEnv(key, defaultValue?.toString());
  return parseInt(value, 10);
}

/**
 * Get a boolean environment variable.
 */
export function getEnvAsBoolean(key: string, defaultValue?: boolean): boolean {
  const value = getEnv(key, defaultValue?.toString());
  return value === 'true' || value === '1' || value === 'yes';
}
