import { forbidden } from '../../utils/httpError.js';
import { createAccount, publicUser } from '../auth/auth.service.js';
import { canCreateRole } from '../auth/roles.policy.js';

// Crea una cuenta de personal (DESIGNER o ADMIN). "actor" es quien hace la petición (req.user).
export async function createStaffAccount(actor, data) {
  // La ruta ya exige ser ADMIN; la regla también vive aquí por si otra ruta llama a esta función.
  if (!canCreateRole(actor.role, data.role)) {
    throw forbidden('No tienes permiso para crear cuentas con ese rol');
  }
  const user = await createAccount(data);
  return { user: publicUser(user) };
}
