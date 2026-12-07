import { z } from 'zod';

export const listProductsQuery = z.object({
  category: z.string().trim().optional(), // slug de categoría (B2.4)
  search: z.string().trim().optional(), // nombre o palabra clave (B2.5)
});

export const productParams = z.object({ id: z.string().min(1) });

// Una imagen es una URL http(s) o una ruta propia del sitio (por ejemplo /uploads/foto.png).
// Se rechazan otros esquemas (javascript:, data:) y las rutas "//dominio" (que apuntan a otro sitio).
const imageRef = z
  .string()
  .trim()
  .max(500, 'La dirección de la imagen es muy larga')
  .refine(
    (v) => /^https?:\/\//i.test(v) || (v.startsWith('/') && !v.startsWith('//')),
    'Cada imagen debe ser una URL http(s) o una ruta que empiece con /',
  );

export const createProductBody = z.object({
  categoryId: z.string().min(1, 'Elige una categoría'),
  name: z.string().trim().min(2, 'El nombre es muy corto').max(120, 'El nombre es muy largo'),
  description: z
    .string()
    .trim()
    .min(1, 'La descripción es obligatoria')
    .max(2000, 'La descripción es muy larga (máximo 2000 caracteres)'),
  images: z.array(imageRef).max(10, 'Máximo 10 imágenes').default([]),
  // null = requiere cotización. El tope coincide con la columna numeric(10,2) de la base de datos.
  basePrice: z
    .number()
    .nonnegative('El precio no puede ser negativo')
    .max(99999999.99, 'El precio es demasiado alto')
    .nullable()
    .default(null),
  available: z.boolean().default(true),
});
