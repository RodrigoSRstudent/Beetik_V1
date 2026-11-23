import { Router } from 'express';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { validate } from '../../middleware/validate.js';
import { requireAuth, requireRole } from '../../middleware/auth.js';
import { createStaffSchema, userParams } from './users.schemas.js';
import * as service from './users.service.js';

export const usersRouter = Router();

// Todas las rutas de este router son solo para ADMIN: primero se comprueba quién es (sesión y rol)
// y después se validan los datos.
usersRouter.use(requireAuth, requireRole('ADMIN'));

// GET /api/admin/users   → lista de cuentas (id, nombre, correo y rol)
usersRouter.get(
  '/',
  asyncHandler(async (_req, res) => {
    res.json({ data: await service.listUsers() });
  }),
);

// POST /api/admin/users   → crea una cuenta de diseñador o administrador
usersRouter.post(
  '/',
  validate({ body: createStaffSchema }),
  asyncHandler(async (req, res) => {
    res.status(201).json(await service.createStaffAccount(req.user, req.valid.body));
  }),
);

// DELETE /api/admin/users/:id   → elimina una cuenta (con las reglas de roles.policy.js)
usersRouter.delete(
  '/:id',
  validate({ params: userParams }),
  asyncHandler(async (req, res) => {
    await service.deleteUser(req.user, req.valid.params.id);
    res.status(204).end();
  }),
);
