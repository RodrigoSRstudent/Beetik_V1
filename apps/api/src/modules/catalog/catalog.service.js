import { prisma } from '../../db/prisma.js';
import { badRequest, conflict, notFound } from '../../utils/httpError.js';
import { slugify } from '../../utils/slugify.js';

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

const MAX_SLUG_ATTEMPTS = 50;

export async function createProduct(data) {
  const categoria = await prisma.category.findUnique({ where: { id: data.categoryId } });
  if (!categoria) throw badRequest('La categoría no existe');

  // Busca una dirección (slug) libre: "nombre", "nombre-2", "nombre-3"...
  // Si otra petición toma esa dirección justo antes de guardar, la base de datos rechaza el
  // duplicado (error P2002) y se intenta con la siguiente en lugar de fallar con un error 500.
  const base = slugify(data.name) || 'producto';
  for (let n = 1; n <= MAX_SLUG_ATTEMPTS; n++) {
    const slug = n === 1 ? base : `${base}-${n}`;
    if (await prisma.product.findUnique({ where: { slug } })) continue;
    try {
      const product = await prisma.product.create({
        data: { ...data, slug },
        include: { category: { select: { id: true, name: true, slug: true } } },
      });
      return serializeProduct(product);
    } catch (err) {
      if (err.code !== 'P2002') throw err; // cualquier otro error no es un choque de slug
    }
  }
  throw conflict('No se pudo generar una dirección única para el producto. Prueba con otro nombre.');
}
