import { Router } from 'express';
import { requireAuth, requireRole } from '../../middleware/auth.js';
import { notImplemented } from '../../utils/httpError.js';

export const designerRouter = Router();

// Validación del diseñador y propuestas de diseño (B5, B6). Solo roles DESIGNER y ADMIN.
// TODO B5.2/B5.3 GET  /api/designer/requests                    → bandeja con filtros por estado
// TODO B5.6      POST /api/designer/requests/:id/questions      → pregunta de aclaración
// TODO B5.10     POST /api/designer/requests/:id/approve        → aprueba requerimientos
// TODO B5.11     POST /api/designer/requests/:id/pause          → pausa/rechaza con motivo
// TODO B6.3/B6.5 POST /api/designer/requests/:id/proposals      → nueva versión de propuesta
// TODO B6.6      POST /api/designer/proposals/:id/send          → enviar versión al cliente
designerRouter.use('/designer', requireAuth, requireRole('DESIGNER', 'ADMIN'), (_req, _res, next) =>
  next(notImplemented('B5.x, B6.x')),
);
