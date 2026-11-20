import { z } from 'zod';

export const listProductsQuery = z.object({
  category: z.string().trim().optional(), // slug de categoría (B2.4)
  search: z.string().trim().optional(), // nombre o palabra clave (B2.5)
});

export const productParams = z.object({ id: z.string().min(1) });

export const createProductBody = z.object({
  categoryId: z.string().min(1, 'Elige una categoría'),
  name: z.string().trim().min(2, 'El nombre es muy corto').max(120),
  description: z.string().trim().min(1, 'La descripción es obligatoria'),
  images: z.array(z.string().trim().min(1)).default([]),
  basePrice: z.number().nonnegative().nullable().default(null), // null = requiere cotización
  available: z.boolean().default(true),
});