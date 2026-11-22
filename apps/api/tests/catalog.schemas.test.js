import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createProductBody } from '../src/modules/catalog/catalog.schemas.js';

const valid = { categoryId: 'cat1', name: '  Maceta nueva ', description: 'Una maceta.' };

test('un producto mínimo es válido y recibe valores por defecto', () => {
  const r = createProductBody.safeParse(valid);
  assert.equal(r.success, true);
  assert.deepEqual(r.data, {
    categoryId: 'cat1',
    name: 'Maceta nueva',
    description: 'Una maceta.',
    images: [],
    basePrice: null,
    available: true,
  });
});

test('descarta campos que el formulario no debe poder establecer', () => {
  const r = createProductBody.safeParse({ ...valid, slug: 'x', retiredAt: '2026-01-01', modelUrl: '/a.glb', id: 'otro' });
  assert.equal(r.success, true);
  for (const campo of ['slug', 'retiredAt', 'modelUrl', 'id']) assert.equal(campo in r.data, false, campo);
});

test('rechaza nombre o descripción inválidos', () => {
  assert.equal(createProductBody.safeParse({ ...valid, name: 'A' }).success, false);
  assert.equal(createProductBody.safeParse({ ...valid, name: 'x'.repeat(121) }).success, false);
  assert.equal(createProductBody.safeParse({ ...valid, description: '   ' }).success, false);
  assert.equal(createProductBody.safeParse({ ...valid, description: 'x'.repeat(2001) }).success, false);
});

test('el precio debe ser un número entre 0 y el máximo de la base de datos, o nulo', () => {
  assert.equal(createProductBody.safeParse({ ...valid, basePrice: 0 }).success, true);
  assert.equal(createProductBody.safeParse({ ...valid, basePrice: 150.5 }).success, true);
  assert.equal(createProductBody.safeParse({ ...valid, basePrice: null }).success, true);
  assert.equal(createProductBody.safeParse({ ...valid, basePrice: -1 }).success, false);
  assert.equal(createProductBody.safeParse({ ...valid, basePrice: 100000000 }).success, false);
  assert.equal(createProductBody.safeParse({ ...valid, basePrice: '100' }).success, false);
});

test('las imágenes aceptan URL http(s) y rutas propias', () => {
  const r = createProductBody.safeParse({ ...valid, images: ['https://x.com/a.png', 'http://x.com/b.jpg', '/uploads/c.webp'] });
  assert.equal(r.success, true);
});

test('las imágenes rechazan esquemas peligrosos, rutas a otro sitio y exceso', () => {
  for (const mala of ['javascript:alert(1)', 'data:image/png;base64,AAAA', '//evil.com/a.png', 'foto.png', '']) {
    assert.equal(createProductBody.safeParse({ ...valid, images: [mala] }).success, false, `debería rechazar "${mala}"`);
  }
  assert.equal(createProductBody.safeParse({ ...valid, images: Array(11).fill('/a.png') }).success, false);
  assert.equal(createProductBody.safeParse({ ...valid, images: ['/' + 'a'.repeat(500)] }).success, false);
});
