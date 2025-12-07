import { Router } from 'express';

const router = Router();

/**
 * Environment API routes.
 * Implementations come in Phase 5.
 */

// POST /environment
router.post('/', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

// GET /spec/:specId/environments
router.get('/spec/:specId/environments', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

// GET /environment/:envId
router.get('/:envId', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

// PUT /environment/:envId
router.put('/:envId', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

// DELETE /environment/:envId
router.delete('/:envId', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

export default router;
