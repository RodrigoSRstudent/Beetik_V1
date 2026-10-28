import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TRANSITIONS, STATUS_LABELS, canTransition, canRoleTransition } from '../src/modules/tracking/status.machine.js';

test('todos los estados tienen etiqueta y definición de transiciones', () => {
  for (const status of Object.keys(TRANSITIONS)) {
    assert.ok(STATUS_LABELS[status], `falta etiqueta para ${status}`);
    for (const next of TRANSITIONS[status]) {
      assert.ok(TRANSITIONS[next], `${status} apunta a un estado inexistente: ${next}`);
    }
  }
});

test('no se puede saltar de forma arbitraria entre estados', () => {
  assert.equal(canTransition('RECEIVED', 'IN_PRODUCTION'), false);
  assert.equal(canTransition('RECEIVED', 'IN_REVIEW'), true);
});

test('fabricación exige pasar por diseño aprobado', () => {
  assert.equal(canTransition('AWAITING_CLIENT_APPROVAL', 'IN_PRODUCTION'), false);
  assert.equal(canTransition('DESIGN_APPROVED', 'IN_PRODUCTION'), true);
});

test('solo el cliente aprueba el diseño; el diseñador no', () => {
  assert.equal(canRoleTransition('CLIENT', 'AWAITING_CLIENT_APPROVAL', 'DESIGN_APPROVED'), true);
  assert.equal(canRoleTransition('DESIGNER', 'AWAITING_CLIENT_APPROVAL', 'DESIGN_APPROVED'), false);
});

test('el cliente no puede mover estados internos', () => {
  assert.equal(canRoleTransition('CLIENT', 'RECEIVED', 'IN_REVIEW'), false);
  assert.equal(canRoleTransition('DESIGNER', 'RECEIVED', 'IN_REVIEW'), true);
});
