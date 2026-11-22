import { test } from 'node:test';
import assert from 'node:assert/strict';
import { slugify } from '../src/utils/slugify.js';

test('convierte nombres de producto en direcciones legibles', () => {
  assert.equal(slugify('Soporte para celular'), 'soporte-para-celular');
  assert.equal(slugify('Maceta geométrica'), 'maceta-geometrica');
  assert.equal(slugify('Dragón articulado'), 'dragon-articulado');
  assert.equal(slugify('Ñandú & Co.'), 'nandu-co');
});

test('limpia espacios y guiones sobrantes', () => {
  assert.equal(slugify('  --Hola   Mundo--  '), 'hola-mundo');
});

test('un texto sin letras ni números da una cadena vacía (el servicio usa "producto")', () => {
  assert.equal(slugify('¡¡¡???'), '');
});
