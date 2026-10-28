import { z } from 'zod';

export const listProductsQuery = z.object({
  category: z.string().trim().optional(), // slug de categoría (B2.4)
  search: z.string().trim().optional(), // nombre o palabra clave (B2.5)
});

export const productParams = z.object({ id: z.string().min(1) });
