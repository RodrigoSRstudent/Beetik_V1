import { Router } from 'express';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { validate } from '../../middleware/validate.js';
import { listProductsQuery, productParams } from './catalog.schemas.js';
import * as service from './catalog.service.js';

export const catalogRouter = Router();

// GET /api/categories   (B2.1)
catalogRouter.get(
  '/categories',
  asyncHandler(async (_req, res) => {
    res.json({ data: await service.listCategories() });
  }),
);

// GET /api/products?category=<slug>&search=<texto>   (B2.2, B2.4, B2.5)
catalogRouter.get(
  '/products',
  validate({ query: listProductsQuery }),
  asyncHandler(async (req, res) => {
    res.json({ data: await service.listProducts(req.valid.query) });
  }),
);

// GET /api/products/:id   (B2.3)
catalogRouter.get(
  '/products/:id',
  validate({ params: productParams }),
  asyncHandler(async (req, res) => {
    res.json({ data: await service.getProduct(req.valid.params.id) });
  }),
);
