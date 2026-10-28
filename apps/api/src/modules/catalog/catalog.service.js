import { prisma } from '../../db/prisma.js';
import { notFound } from '../../utils/httpError.js';

// Prisma devuelve Decimal como objeto; el frontend recibe números (o null = requiere cotización).
const serializeProduct = (p) => ({
  ...p,
  basePrice: p.basePrice === null ? null : Number(p.basePrice),
});

export async function listCategories() {
  return prisma.category.findMany({ orderBy: { name: 'asc' } });
}

export async function listProducts({ category, search }) {
  const products = await prisma.product.findMany({
    where: {
      available: true,
      ...(category ? { category: { slug: category } } : {}),
      ...(search
        ? {
            OR: [
              { name: { contains: search, mode: 'insensitive' } },
              { description: { contains: search, mode: 'insensitive' } },
            ],
          }
        : {}),
    },
    include: { category: { select: { id: true, name: true, slug: true } } },
    orderBy: { name: 'asc' },
  });
  return products.map(serializeProduct);
}

// Acepta el id o el slug del producto (B2.3)
export async function getProduct(idOrSlug) {
  const product = await prisma.product.findFirst({
    where: { OR: [{ id: idOrSlug }, { slug: idOrSlug }] },
    include: {
      category: { select: { id: true, name: true, slug: true } },
      options: { orderBy: { sortOrder: 'asc' } },
      materials: { include: { material: { select: { id: true, name: true, description: true } } } },
    },
  });
  if (!product) throw notFound('Producto no encontrado');

  const { materials, ...rest } = serializeProduct(product);
  return { ...rest, materials: materials.map((m) => m.material) };
}
