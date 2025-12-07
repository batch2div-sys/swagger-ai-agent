import { Request, Response, NextFunction } from 'express';
import { AppError } from '../errors/AppError';
import logger from '../../infrastructure/logging/Logger';
import type { IErrorResponse } from '../types';

/**
 * Global error handling middleware.
 */
export function errorHandlerMiddleware(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  logger.error({
    message: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method,
  });

  let statusCode = 500;
  let message = 'Internal server error';

  if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
  }

  const errorResponse: IErrorResponse = {
    error: 'Error',
    message,
    statusCode,
    timestamp: new Date().toISOString(),
  };

  res.status(statusCode).json(errorResponse);
}
