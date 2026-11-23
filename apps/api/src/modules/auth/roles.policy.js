// Reglas de qué cuentas se pueden crear o eliminar y quién puede hacerlo. Es la fuente única para la API.
// Es código puro (sin base de datos): se prueba en apps/api/tests/roles.policy.test.js
// y apps/api/tests/user-deletion.policy.test.js.

// El registro público (POST /api/auth/register) SIEMPRE crea este rol, sin importar lo que envíe el navegador.
export const PUBLIC_REGISTRATION_ROLE = 'CLIENT';

// Roles del personal de la empresa. No se pueden obtener registrándose desde la página pública.
export const STAFF_ROLES = ['DESIGNER', 'ADMIN'];

// Rol de quien crea la cuenta → roles que puede crear.
const CREATABLE_BY = {
  ADMIN: ['DESIGNER', 'ADMIN'],
};

export const canCreateRole = (actorRole, targetRole) =>
  Object.hasOwn(CREATABLE_BY, actorRole) && CREATABLE_BY[actorRole].includes(targetRole);

// ───── Eliminar cuentas ─────
// Devuelve null si la cuenta se puede eliminar; si no, el motivo por el que se bloquea.
//   actor:      quien hace la petición   { id, role }
//   target:     la cuenta a eliminar     { id, role }
//   adminCount: cuántos administradores existen ahora (solo importa si target es ADMIN)
// Que la cuenta tenga actividad (pedidos, mensajes…) NO se decide aquí: la base de datos lo impide.
export function deleteBlockReason({ actor, target, adminCount }) {
  if (actor?.role !== 'ADMIN') return 'NOT_ADMIN';
  if (actor.id === target.id) return 'SELF';
  // "!(x > 1)" y no "x <= 1": si el conteo falta o no es un número, se bloquea por seguridad.
  if (target.role === 'ADMIN' && !(adminCount > 1)) return 'LAST_ADMIN';
  return null;
}
