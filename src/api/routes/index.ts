import { Router } from 'express';
import specRoutes from './spec.routes';
import environmentRoutes from './environment.routes';
import executionRoutes from './execution.routes';
import testgenRoutes from './testgen.routes';
import mcpRoutes from './mcp.routes';

const router = Router();

/**
 * Aggregate all API routes.
 */
router.use('/spec', specRoutes);
router.use('/environment', environmentRoutes);
router.use('/execution', executionRoutes);
router.use('/testgen', testgenRoutes);
router.use('/mcp', mcpRoutes);

export default router;
