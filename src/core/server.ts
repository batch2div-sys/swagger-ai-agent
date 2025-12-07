import http from 'http';
import { createApp } from './app';
import { appConfig } from './config';
import logger from '../infrastructure/logging/Logger';

let server: http.Server | null = null;

/**
 * Start the HTTP server.
 */
export async function startServer(): Promise<http.Server> {
  const app = createApp();
  const port = appConfig.app.port;

  return new Promise((resolve, reject) => {
    server = app.listen(port, () => {
      logger.info(`Server running on http://localhost:${port}`);
      logger.info(`Environment: ${appConfig.app.environment}`);
      resolve(server!);
    });

    server.on('error', (err) => {
      logger.error('Server error:', err);
      reject(err);
    });
  });
}

/**
 * Stop the HTTP server gracefully.
 */
export async function stopServer(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (!server) {
      resolve();
      return;
    }

    server.close((err) => {
      if (err) {
        logger.error('Error stopping server:', err);
        reject(err);
      } else {
        logger.info('Server stopped gracefully');
        resolve();
      }
    });
  });
}
