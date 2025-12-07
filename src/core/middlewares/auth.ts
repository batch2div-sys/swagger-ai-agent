import { Request, Response, NextFunction } from 'express';

/**
 * Stub middleware for authentication.
 * To be implemented in Phase 1 or later phases.
 */
export function authMiddleware(req: Request, res: Response, next: NextFunction): void {
  // TODO: Implement authentication logic (JWT, API keys, etc.)
  next();
}
