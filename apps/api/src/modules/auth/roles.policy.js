// Reglas de qué cuentas se pueden crear y quién puede crearlas. Es la fuente única para la API.
// Es código puro (sin base de datos): se prueba en apps/api/tests/roles.policy.test.js.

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
