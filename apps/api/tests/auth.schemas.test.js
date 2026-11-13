import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerSchema } from '../src/modules/auth/auth.schemas.js';
import { createStaffSchema } from '../src/modules/users/users.schemas.js';

const valid = { email: 'Ana@Demo.com', password: '12345678', name: '  Ana  ' };

test('el registro público descarta cualquier "role" que envíe el navegador', () => {
  const result = registerSchema.safeParse({ ...valid, role: 'ADMIN' });
  assert.equal(result.success, true);
  assert.equal('role' in result.data, false);
  assert.deepEqual(result.data, { email: 'ana@demo.com', password: '12345678', name: 'Ana' });
});

test('el registro público rechaza datos inválidos', () => {
  assert.equal(registerSchema.safeParse({ ...valid, password: '1234567' }).success, false);
  assert.equal(registerSchema.safeParse({ ...valid, email: 'no-es-correo' }).success, false);
  assert.equal(registerSchema.safeParse({ ...valid, name: 'A' }).success, false);
});

test('la creación de personal acepta DESIGNER y ADMIN', () => {
  for (const role of ['DESIGNER', 'ADMIN']) {
    const result = createStaffSchema.safeParse({ ...valid, role });
    assert.equal(result.success, true, `debería aceptar ${role}`);
    assert.equal(result.data.role, role);
  }
});

test('la creación de personal rechaza CLIENT, roles inventados y rol ausente', () => {
  assert.equal(createStaffSchema.safeParse({ ...valid, role: 'CLIENT' }).success, false);
  assert.equal(createStaffSchema.safeParse({ ...valid, role: 'SUPERADMIN' }).success, false);
  assert.equal(createStaffSchema.safeParse(valid).success, false);
});

test('la creación de personal exige los mismos datos básicos que el registro', () => {
  assert.equal(createStaffSchema.safeParse({ ...valid, role: 'DESIGNER', password: 'corta' }).success, false);
  assert.equal(createStaffSchema.safeParse({ ...valid, role: 'DESIGNER', email: 'x' }).success, false);
});
