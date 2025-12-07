import express, { Application, Request, Response, Router } from 'express';
import { requestLoggerMiddleware } from './middlewares/requestLogger';
import { errorHandlerMiddleware } from './middlewares/errorHandler';
import { appConfig } from './config';
import type { IHealthResponse } from './types';

/**
 * Create and configure Express application.
 */
export function createApp(): Application {
  const app = express();

  // Middleware: JSON parsing
  app.use(express.json());

  // Middleware: Request logging
  app.use(requestLoggerMiddleware);

  // Health check endpoint
  app.get('/health', (req: Request, res: Response) => {
    const uptime = process.uptime();
    const healthResponse: IHealthResponse = {
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime,
    };
    res.status(200).json(healthResponse);
  });

  // API Routes placeholder
  const apiRouter = Router();
  
  // Spec routes
  const specRouter = Router();
  specRouter.post('/import', (req, res) => res.status(501).json({ message: 'Not implemented yet' }));
  specRouter.post('/validate', (req, res) => res.status(501).json({ message: 'Not implemented yet' }));
  specRouter.get('/:specId', (req, res) => res.status(501).json({ message: 'Not implemented yet' }));
  specRouter.get('/:specId/operations', (req, res) => res.status(501).json({ message: 'Not implemented yet' }));
  specRouter.get('/:specId/tags', (req, res) => res.status(501).json({ message: 'Not implemented yet' }));
  apiRouter.use('/spec', specRouter);

  // Environment routes
  const envRouter = Router();
  envRouter.post('/', (req, res) => res.status(501).json({ message: 'Not implemented yet' }));
  envRouter.get('/:envId', (req, res) => res.status(501).json({ message: 'Not implemented yet' }));
  envRouter.put('/:envId', (req, res) => res.status(501).json({ message: 'Not implemented yet' }));
  envRouter.delete('/:envId', (req, res) => res.status(501).json({ message: 'Not implemented yet' }));
  apiRouter.use('/environment', envRouter);

  // Execution routes
  const execRouter = Router();
  execRouter.post('/plan', (req, res) => res.status(501).json({ message: 'Not implemented yet' }));
  execRouter.post('/run', (req, res) => res.status(501).json({ message: 'Not implemented yet' }));
  execRouter.get('/status/:runId', (req, res) => res.status(501).json({ message: 'Not implemented yet' }));
  execRouter.post('/retry-failed', (req, res) => res.status(501).json({ message: 'Not implemented yet' }));
  apiRouter.use('/execution', execRouter);

  // Test gen routes
  const testgenRouter = Router();
  testgenRouter.post('/generate-axios-tests', (req, res) => res.status(501).json({ message: 'Not implemented yet' }));
  testgenRouter.get('/spec/:specId/preview', (req, res) => res.status(501).json({ message: 'Not implemented yet' }));
  apiRouter.use('/testgen', testgenRouter);

  // MCP routes
  const mcpRouter = Router();
  mcpRouter.post('/swagger/list-operations', (req, res) => res.status(501).json({ message: 'Not implemented yet' }));
  mcpRouter.post('/swagger/plan-run', (req, res) => res.status(501).json({ message: 'Not implemented yet' }));
  mcpRouter.post('/swagger/execute-operation', (req, res) => res.status(501).json({ message: 'Not implemented yet' }));
  mcpRouter.post('/swagger/generate-axios-tests', (req, res) => res.status(501).json({ message: 'Not implemented yet' }));
  apiRouter.use('/mcp', mcpRouter);

  // Mount API router
  app.use('/api', apiRouter);

  // 404 handler
  app.use((req: Request, res: Response) => {
    res.status(404).json({
      error: 'Not Found',
      message: `Route ${req.method} ${req.path} not found`,
      statusCode: 404,
      timestamp: new Date().toISOString(),
    });
  });

  // Error handler (must be last)
  app.use(errorHandlerMiddleware);

  return app;
}
