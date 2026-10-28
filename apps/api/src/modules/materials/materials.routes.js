import { Router } from 'express';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { prisma } from '../../db/prisma.js';

export const materialsRouter = Router();

// GET /api/materials  → catálogo interno de materiales activos (B7.1)
materialsRouter.get(
  '/materials',
  asyncHandler(async (_req, res) => {
    const data = await prisma.material.findMany({ where: { active: true }, orderBy: { name: 'asc' } });
    res.json({ data });
  }),
);

// TODO B7.4/B7.6  PATCH /api/designer/requests/:id/material   → propone/confirma material
// TODO B7.7-B7.11 POST  /api/designer/requests/:id/production → orden, inicio/fin de impresión, QC, incidencias
