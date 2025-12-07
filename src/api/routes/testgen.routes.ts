import { Router } from 'express';

const router = Router();

/**
 * Test Generation API routes.
 * Implementations come in Phase 8.
 */

// POST /testgen/generate-axios-tests
router.post('/generate-axios-tests', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

// GET /testgen/spec/:specId/preview
router.get('/spec/:specId/preview', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

export default router;
