import { Router } from 'express';
import { notImplemented } from '../../utils/httpError.js';

export const chatRouter = Router();

// Chat de requerimientos (B3). El cuestionario está modelado en datos (Questionnaire / Question).
// TODO B3.4  POST /api/chat/sessions                 → inicia sesión asociada a un producto
// TODO B3.5  GET  /api/chat/sessions/:id/next        → siguiente pregunta (considera showIf, B3.9)
// TODO B3.6  POST /api/chat/sessions/:id/answers     → registra y valida respuesta (B3.7)
// TODO B3.10 GET  /api/chat/sessions/:id/summary     → resumen legible de requerimientos
// TODO B3.13 POST /api/chat/sessions/:id/attachments → imágenes/archivos de referencia
chatRouter.use('/chat', (_req, _res, next) => next(notImplemented('B3.4 a B3.13')));
