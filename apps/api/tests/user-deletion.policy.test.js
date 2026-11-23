import { test } from 'node:test';
import assert from 'node:assert/strict';
import { deleteBlockReason } from '../src/modules/auth/roles.policy.js';

const admin = { id: 'a1', role: 'ADMIN' };
const designer = { id: 'd1', role: 'DESIGNER' };
const client = { id: 'c1', role: 'CLIENT' };

test('solo un administrador puede eliminar cuentas', () => {
  for (const actor of [designer, client, undefined, null, { id: 'x', role: 'HACKER' }]) {
    assert.equal(deleteBlockReason({ actor, target: client, adminCount: 3 }), 'NOT_ADMIN');
  }
});

test('nadie puede eliminar su propia cuenta, ni siquiera un administrador', () => {
  assert.equal(deleteBlockReason({ actor: admin, target: admin, adminCount: 3 }), 'SELF');
});

test('un administrador puede eliminar clientes y diseñadores', () => {
  assert.equal(deleteBlockReason({ actor: admin, target: client, adminCount: 1 }), null);
  assert.equal(deleteBlockReason({ actor: admin, target: designer, adminCount: 1 }), null);
});

test('un administrador puede eliminar a otro administrador si queda al menos uno', () => {
  assert.equal(deleteBlockReason({ actor: admin, target: { id: 'a2', role: 'ADMIN' }, adminCount: 2 }), null);
});

test('no se puede eliminar al último administrador, ni cuando el conteo falta', () => {
  const otroAdmin = { id: 'a2', role: 'ADMIN' };
  assert.equal(deleteBlockReason({ actor: admin, target: otroAdmin, adminCount: 1 }), 'LAST_ADMIN');
  assert.equal(deleteBlockReason({ actor: admin, target: otroAdmin, adminCount: 0 }), 'LAST_ADMIN');
  assert.equal(deleteBlockReason({ actor: admin, target: otroAdmin }), 'LAST_ADMIN');
});

test('el motivo "propia cuenta" tiene prioridad sobre "último administrador"', () => {
  assert.equal(deleteBlockReason({ actor: admin, target: admin, adminCount: 1 }), 'SELF');
});
