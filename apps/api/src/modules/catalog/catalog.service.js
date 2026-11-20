import { prisma } from '../../db/prisma.js';
import { badRequest, notFound } from '../../utils/httpError.js';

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

// ───── Crear producto (solo DESIGNER y ADMIN, ver la ruta) ─────

function slugify(texto) {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export async function createProduct(data) {
  const categoria = await prisma.category.findUnique({ where: { id: data.categoryId } });
  if (!categoria) throw badRequest('La categoría no existe');

  // Si ya existe un producto con ese slug, agrega -2, -3, etc.
  const base = slugify(data.name) || 'producto';
  let slug = base;
  for (let n = 2; await prisma.product.findUnique({ where: { slug } }); n++) {
    slug = `${base}-${n}`;
  }

  const product = await prisma.product.create({
    data: { ...data, slug },
    include: { category: { select: { id: true, name: true, slug: true } } },
  });
  return serializeProduct(product);
}