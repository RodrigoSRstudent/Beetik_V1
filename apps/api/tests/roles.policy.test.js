import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PUBLIC_REGISTRATION_ROLE, STAFF_ROLES, canCreateRole } from '../src/modules/auth/roles.policy.js';

test('el registro público solo crea clientes', () => {
  assert.equal(PUBLIC_REGISTRATION_ROLE, 'CLIENT');
  assert.ok(!STAFF_ROLES.includes(PUBLIC_REGISTRATION_ROLE));
});

test('un administrador puede crear diseñadores y administradores', () => {
  assert.equal(canCreateRole('ADMIN', 'DESIGNER'), true);
  assert.equal(canCreateRole('ADMIN', 'ADMIN'), true);
});

test('un administrador no crea clientes desde el panel (los clientes se registran solos)', () => {
  assert.equal(canCreateRole('ADMIN', 'CLIENT'), false);
});

test('un diseñador o un cliente no pueden crear ninguna cuenta', () => {
  for (const actor of ['DESIGNER', 'CLIENT']) {
    for (const target of ['CLIENT', 'DESIGNER', 'ADMIN']) {
      assert.equal(canCreateRole(actor, target), false, `${actor} no debería crear ${target}`);
    }
  }
});

test('valores desconocidos o raros nunca dan permiso', () => {
  assert.equal(canCreateRole(undefined, 'ADMIN'), false);
  assert.equal(canCreateRole('HACKER', 'ADMIN'), false);
  assert.equal(canCreateRole('constructor', 'ADMIN'), false);
  assert.equal(canCreateRole('ADMIN', undefined), false);
  assert.equal(canCreateRole('ADMIN', 'toString'), false);
});
