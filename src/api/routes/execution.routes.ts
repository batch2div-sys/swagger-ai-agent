import { Router } from 'express';

const router = Router();

/**
 * Execution API routes.
 * Implementations come in Phases 6-7.
 */

// POST /execution/plan
router.post('/plan', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

// POST /execution/run
router.post('/run', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

// GET /execution/status/:runId
router.get('/status/:runId', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

// POST /execution/retry-failed
router.post('/retry-failed', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

export default router;
