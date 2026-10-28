import { Router } from 'express';
import { requireAuth } from '../../middleware/auth.js';
import { notImplemented } from '../../utils/httpError.js';

export const requestsRouter = Router();

// Carrito → solicitud (B4). Usar generateFolio() de utils/folio.js para el folio (B4.9).
// TODO B4.6  POST /api/requests        → valida productos/opciones (B4.2, B4.3), calcula precios
//                                         en servidor (B4.4), crea Request con estado RECEIVED y
//                                         primera fila de historial (B4.10)
// TODO B4.11 GET  /api/requests/:id    → detalle (solo dueño, diseñador asignado o ADMIN)
// TODO B4.12 GET  /api/requests        → solicitudes del cliente autenticado
requestsRouter.use('/requests', requireAuth, (_req, _res, next) => next(notImplemented('B4.6, B4.11, B4.12')));
