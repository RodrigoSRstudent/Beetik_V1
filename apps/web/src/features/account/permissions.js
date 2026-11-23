// Roles y permisos del frontend. Es el único lugar donde se decide "qué puede hacer cada rol".
// La seguridad real está en el backend (requireAuth / requireRole); esto solo decide qué se muestra.

export const ROLE_LABELS = {
  CLIENT: 'Cliente',
  DESIGNER: 'Diseñador',
  ADMIN: 'Administrador',
};

const STAFF_ROLES = ['DESIGNER', 'ADMIN'];

// Personal de la empresa (diseñador o administrador)
export const isStaff = (user) => STAFF_ROLES.includes(user?.role);

// Cliente: ve productos y compra
export const canBuy = (user) => user?.role === 'CLIENT';

// Diseñador y admin: añadir y retirar productos del catálogo
export const canManageCatalog = (user) => isStaff(user);

// Solo el administrador gestiona usuarios desde el Panel interno: verlos, crear cuentas de personal y eliminarlas
export const canManageUsers = (user) => user?.role === 'ADMIN';

// Pantalla a la que se envía a cada rol al iniciar sesión (si no venía de otra página):
// el administrador cae en el Panel interno; el resto, en el inicio.
export const homePathFor = (user) => (user?.role === 'ADMIN' ? '/admin' : '/');
