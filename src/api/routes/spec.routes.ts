import { Router } from 'express';

const router = Router();

/**
 * Spec API routes.
 * Implementations come in Phase 4.
 */

// POST /spec/import
router.post('/import', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

// POST /spec/validate
router.post('/validate', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

// GET /spec/:specId
router.get('/:specId', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

// GET /spec/:specId/operations
router.get('/:specId/operations', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

// GET /spec/:specId/tags
router.get('/:specId/tags', (req, res) => {
  res.status(501).json({ message: 'Not implemented yet' });
});

export default router;
