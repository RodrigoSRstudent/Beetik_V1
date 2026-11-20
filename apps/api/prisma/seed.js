// Datos de prueba reproducibles (B1.15). Ejecutar: npm run db:seed
// Es idempotente: se puede correr varias veces sin duplicar datos.
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const COLORS = [
  { value: 'blanco', label: 'Blanco', priceDelta: 0 },
  { value: 'negro', label: 'Negro', priceDelta: 0 },
  { value: 'rojo', label: 'Rojo', priceDelta: 0 },
  { value: 'azul', label: 'Azul', priceDelta: 0 },
];

async function main() {
  // Usuarios de demostración. CAMBIAR contraseñas si alguna vez se despliega públicamente.
  const hash = await bcrypt.hash('Demo1234!', 10);
  for (const u of [
    { email: 'cliente@demo.com', name: 'Cliente Demo', role: 'CLIENT' },
    { email: 'cliente2@demo.com', name: 'Cliente Demo 2', role: 'CLIENT' }, // Sprint 2: pruebas de permisos del chat
    { email: 'disenador@demo.com', name: 'Diseñador Demo', role: 'DESIGNER' },
    { email: 'admin@demo.com', name: 'Admin Demo', role: 'ADMIN' },
  ]) {
    await prisma.user.upsert({ where: { email: u.email }, update: {}, create: { ...u, passwordHash: hash } });
  }

  // Materiales (B7.1)
  const materials = {};
  for (const m of [
    { name: 'PLA', description: 'Fácil de imprimir, buen acabado. Uso interior.', properties: { resistencia: 'media', flexibilidad: 'baja' } },
    { name: 'PETG', description: 'Más resistente e impermeable que el PLA.', properties: { resistencia: 'alta', flexibilidad: 'media' } },
    { name: 'TPU', description: 'Flexible, para piezas que deben doblarse.', properties: { resistencia: 'alta', flexibilidad: 'alta' } },
  ]) {
    materials[m.name] = await prisma.material.upsert({ where: { name: m.name }, update: {}, create: m });
  }

  // Categorías (F2.1): lista inicial a validar con el equipo
  const categories = {};
  for (const c of [
    { name: 'Hogar y organización', slug: 'hogar' },
    { name: 'Accesorios', slug: 'accesorios' },
    { name: 'Figuras y decoración', slug: 'decoracion' },
    { name: 'Accesorios para cosplay pequeños', slug: 'cosplay-pequenos' },
  { name: 'Accesorios para cosplay grandes', slug: 'cosplay-grandes' },
  { name: 'Artículos varios', slug: 'articulos-varios' },
  { name: 'Decoración para el hogar', slug: 'decoracion-hogar' },
  { name: 'Figuras variadas', slug: 'figuras' },
  ]) {
    categories[c.slug] = await prisma.category.upsert({ where: { slug: c.slug }, update: {}, create: c });
  }

  // Productos de ejemplo (F2.2)
  const products = [
    {
      slug: 'organizador-escritorio',
      name: 'Organizador de escritorio',
      category: 'hogar',
      description: 'Organizador modular para lápices, notas y cables. Medidas ajustables.',
      basePrice: 180,
      dimensions: { widthMm: 120, heightMm: 90, depthMm: 80 },
      materials: ['PLA', 'PETG'],
      options: [
        { key: 'color', label: 'Color', type: 'COLOR', required: true, choices: COLORS },
        { key: 'tamano', label: 'Tamaño', type: 'SIZE', required: true, choices: [
          { value: 'S', label: 'Chico', priceDelta: 0 },
          { value: 'M', label: 'Mediano', priceDelta: 40 },
          { value: 'L', label: 'Grande', priceDelta: 90 },
        ] },
        { key: 'texto', label: 'Texto grabado', type: 'TEXT', required: false },
      ],
    },
    {
      slug: 'soporte-celular',
      name: 'Soporte para celular',
      category: 'accesorios',
      description: 'Soporte con ángulo regulable para escritorio o buró.',
      basePrice: 95,
      dimensions: { widthMm: 80, heightMm: 110, depthMm: 90 },
      materials: ['PLA', 'PETG'],
      options: [{ key: 'color', label: 'Color', type: 'COLOR', required: true, choices: COLORS }],
    },
    {
      slug: 'figura-personalizada',
      name: 'Figura decorativa personalizada',
      category: 'decoracion',
      description: 'Pieza decorativa a partir de un modelo base. El precio se confirma tras revisar la solicitud.',
      basePrice: null, // requiere cotización (F3.3)
      dimensions: { widthMm: 100, heightMm: 150, depthMm: 100 },
      materials: ['PLA'],
      options: [
        { key: 'color', label: 'Color', type: 'COLOR', required: true, choices: COLORS },
        { key: 'texto', label: 'Texto en la base', type: 'TEXT', required: false },
      ],
    },
        {
      slug: 'orejas-cosplay',
      name: 'Orejas de gato para cosplay',
      category: 'cosplay-pequenos',
      description: 'Par de orejas ligeros para diadema o peluca, listos para pintar.',
      basePrice: 120,
      dimensions: { widthMm: 90, heightMm: 110, depthMm: 40 },
      materials: ['PLA', 'TPU'],
      options: [
        { key: 'color', label: 'Color', type: 'COLOR', required: true, choices: COLORS },
        { key: 'tamano', label: 'Tamaño', type: 'SIZE', required: true, choices: [
          { value: 'S', label: 'Chico', priceDelta: 0 },
          { value: 'M', label: 'Mediano', priceDelta: 30 },
        ] },
      ],
    },
    {
      slug: 'espada-prop',
      name: 'Espada para cosplay (prop)',
      category: 'cosplay-grandes',
      description: 'Réplica decorativa impresa en secciones y ensamblada. El precio se confirma según el diseño y el tamaño.',
      basePrice: null, // requiere cotización
      dimensions: { widthMm: 120, heightMm: 900, depthMm: 30 },
      materials: ['PLA', 'PETG'],
      options: [
        { key: 'color', label: 'Color', type: 'COLOR', required: true, choices: COLORS },
        { key: 'texto', label: 'Texto grabado', type: 'TEXT', required: false },
      ],
    },
    {
      slug: 'llavero-articulado',
      name: 'Llavero articulado',
      category: 'articulos-varios',
      description: 'Pequeño juguete antiestrés con piezas móviles. Ideal para recuerdos de fiestas.',
      basePrice: 45,
      dimensions: { widthMm: 50, heightMm: 70, depthMm: 15 },
      materials: ['PLA', 'TPU'],
      options: [
        { key: 'color', label: 'Color', type: 'COLOR', required: true, choices: COLORS },
        { key: 'texto', label: 'Nombre grabado', type: 'TEXT', required: false },
      ],
    },
    {
      slug: 'maceta-geometrica',
      name: 'Maceta geométrica',
      category: 'decoracion-hogar',
      description: 'Maceta con diseño facetado para plantas pequeñas o suculentas.',
      basePrice: 150,
      dimensions: { widthMm: 110, heightMm: 100, depthMm: 110 },
      materials: ['PLA', 'PETG'],
      options: [
        { key: 'color', label: 'Color', type: 'COLOR', required: true, choices: COLORS },
        { key: 'tamano', label: 'Tamaño', type: 'SIZE', required: true, choices: [
          { value: 'S', label: 'Chica', priceDelta: 0 },
          { value: 'M', label: 'Mediana', priceDelta: 50 },
          { value: 'L', label: 'Grande', priceDelta: 110 },
        ] },
      ],
    },
    {
      slug: 'figura-coleccionable',
      name: 'Figura chiikawa coleccionable',
      category: 'figuras',
      description: 'Figura de un personaje de anime chiikawa a partir de un modelo digital base.',
      basePrice: 260,
      dimensions: { widthMm: 80, heightMm: 140, depthMm: 80 },
      materials: ['PLA'],
      options: [
        { key: 'color', label: 'Color', type: 'COLOR', required: true, choices: COLORS },
        { key: 'texto', label: 'Texto en la base', type: 'TEXT', required: false },
      ],
    },


    /*----------------------------------------*/
    {
      slug: 'porta-llaves-pared',
      name: 'Porta llaves de pared',
      category: 'hogar',
      description: 'Porta llaves con 5 ganchos y repisa pequeña. Se fija con tornillos.',
      basePrice: 120,
      dimensions: { widthMm: 200, heightMm: 80, depthMm: 40 },
      materials: ['PLA', 'PETG'],
      options: [
        { key: 'color', label: 'Color', type: 'COLOR', required: true, choices: COLORS },
        { key: 'texto', label: 'Texto grabado', type: 'TEXT', required: false },
      ],
    },
    {
      slug: 'llavero-personalizado',
      name: 'Llavero personalizado',
      category: 'accesorios',
      description: 'Llavero con nombre o iniciales. Flexible y resistente.',
      basePrice: 45,
      dimensions: { widthMm: 60, heightMm: 30, depthMm: 5 },
      materials: ['PLA', 'TPU'],
      options: [
        { key: 'color', label: 'Color', type: 'COLOR', required: true, choices: COLORS },
        { key: 'texto', label: 'Nombre o iniciales', type: 'TEXT', required: true },
      ],
    },
    {
      slug: 'dragon-articulado',
      name: 'Dragón articulado',
      category: 'decoracion',
      description: 'Figura articulada que se imprime en una sola pieza.',
      basePrice: 220,
      dimensions: { widthMm: 80, heightMm: 40, depthMm: 250 },
      materials: ['PLA'],
      options: [
        { key: 'color', label: 'Color', type: 'COLOR', required: true, choices: COLORS },
      ],
    },

    // Sprint 2: producto ya retirado (retiro lógico). No debe aparecer en el catálogo público,
    // pero sí en el listado de administración de los desarrolladores. Requiere la migración del Sprint 2.
    {
      slug: 'soporte-auriculares-retirado',
      name: 'Soporte para auriculares (retirado, demo)',
      category: 'accesorios',
      description: 'Producto de ejemplo ya retirado del catálogo. Sirve para probar el listado de administración.',
      basePrice: 80,
      dimensions: { widthMm: 100, heightMm: 220, depthMm: 100 },
      retiredAt: new Date('2026-10-15T00:00:00Z'),
      materials: ['PLA'],
      options: [
        { key: 'color', label: 'Color', type: 'COLOR', required: true, choices: COLORS },
      ],
    },

/*----------------------------------------*/

  ];

  for (const p of products) {
    const { category, materials: mats, options, ...data } = p;
    const product = await prisma.product.upsert({
      where: { slug: data.slug },
      update: {},
      create: { ...data, images: [], categoryId: categories[category].id },
    });

    for (const [i, o] of options.entries()) {
      await prisma.customizationOption.upsert({
        where: { productId_key: { productId: product.id, key: o.key } },
        update: {},
        create: { ...o, productId: product.id, sortOrder: i },
      });
    }
    for (const name of mats) {
      await prisma.productMaterial.upsert({
        where: { productId_materialId: { productId: product.id, materialId: materials[name].id } },
        update: {},
        create: { productId: product.id, materialId: materials[name].id },
      });
    }

    // Cuestionario base del chat (B3.1 - B3.3), mismo para todos de momento; ajustar por categoría
    await prisma.questionnaire.upsert({
      where: { productId: product.id },
      update: {},
      create: {
        productId: product.id,
        title: `Requerimientos: ${product.name}`,
        questions: {
          create: [
            { key: 'uso', prompt: '¿Para qué vas a usar la pieza?', type: 'TEXT', required: true, sortOrder: 1 },
            { key: 'dimensiones', prompt: '¿Qué tamaño o dimensiones necesitas?', type: 'TEXT', required: true, sortOrder: 2 },
            { key: 'color_acabado', prompt: '¿Qué color y acabado prefieres?', type: 'TEXT', required: true, sortOrder: 3 },
            { key: 'material_conocido', prompt: '¿Ya sabes qué material quieres?', type: 'CHOICE', required: true, choices: [
              { value: 'si', label: 'Sí' }, { value: 'no', label: 'No, recomiéndenme' },
            ], sortOrder: 4 },
            { key: 'material', prompt: '¿Cuál material?', type: 'TEXT', required: true,
              showIf: { questionKey: 'material_conocido', equals: 'si' }, sortOrder: 5 },
            { key: 'modificaciones', prompt: '¿Qué cambios quieres respecto al modelo original?', type: 'TEXT', required: false, sortOrder: 6 },
            { key: 'referencias', prompt: '¿Tienes imágenes de referencia?', type: 'FILE', required: false, sortOrder: 7 },
            { key: 'comentarios', prompt: '¿Alguna restricción o comentario adicional?', type: 'TEXT', required: false, sortOrder: 8 },
          ],
        },
      },
    });
  }

  console.log('Seed completado.');
  console.log('  Cliente:   cliente@demo.com   / Demo1234!');
  console.log('  Diseñador: disenador@demo.com / Demo1234!');
  console.log('  Cliente 2: cliente2@demo.com  / Demo1234!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
