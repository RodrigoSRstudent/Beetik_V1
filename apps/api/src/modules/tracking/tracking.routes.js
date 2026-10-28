import { Router } from 'express';
import { requireAuth } from '../../middleware/auth.js';
import { notImplemented } from '../../utils/httpError.js';
import { STATUS_LABELS, TRANSITIONS } from './status.machine.js';

export const trackingRouter = Router();

// GET /api/statuses  → catálogo oficial de estados y transiciones (B8.1). Público.
trackingRouter.get('/statuses', (_req, res) => {
  res.json({
    data: Object.keys(STATUS_LABELS).map((key) => ({
      key,
      label: STATUS_LABELS[key],
      next: TRANSITIONS[key],
    })),
  });
});

// TODO B8.15 / F6.5: GET /api/requests/:id/tracking  → estado actual + historial
trackingRouter.get('/requests/:id/tracking', requireAuth, (_req, _res, next) => next(notImplemented('B8.15')));

// TODO B8.16 / B8.14: PATCH /api/requests/:id/status  → validar con canRoleTransition() y
// guardar una fila en RequestStatusHistory (estado anterior, nuevo, quién y cuándo).
trackingRouter.patch('/requests/:id/status', requireAuth, (_req, _res, next) => next(notImplemented('B8.16')));
