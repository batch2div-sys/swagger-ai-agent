import { Router } from 'express';

const router = Router();

/**
 * MCP API routes.
 * Implementations come in Phase 10.
 */

// POST /mcp/swagger/list-operations
router.post('/swagger/list-operations', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

// POST /mcp/swagger/plan-run
router.post('/swagger/plan-run', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

// POST /mcp/swagger/execute-operation
router.post('/swagger/execute-operation', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

// POST /mcp/swagger/generate-axios-tests
router.post('/swagger/generate-axios-tests', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

export default router;
