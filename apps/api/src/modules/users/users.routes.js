import { Router } from 'express';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { validate } from '../../middleware/validate.js';
import { requireAuth, requireRole } from '../../middleware/auth.js';
import { createStaffSchema } from './users.schemas.js';
import * as service from './users.service.js';

export const usersRouter = Router();

// POST /api/admin/users   → crea una cuenta de diseñador o administrador. Solo ADMIN.
// Primero se comprueba quién es (sesión y rol) y después se validan los datos.
usersRouter.post(
  '/',
  requireAuth,
  requireRole('ADMIN'),
  validate({ body: createStaffSchema }),
  asyncHandler(async (req, res) => {
    res.status(201).json(await service.createStaffAccount(req.user, req.valid.body));
  }),
);
