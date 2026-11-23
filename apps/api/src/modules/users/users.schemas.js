import { z } from 'zod';
import { STAFF_ROLES } from '../auth/roles.policy.js';

// Datos para crear una cuenta de personal. A diferencia del registro público, aquí SÍ se elige el rol,
// pero solo entre los roles del personal; CLIENT no es válido (los clientes se registran solos).
export const createStaffSchema = z.object({
  email: z.string().email('Correo inválido').toLowerCase(),
  password: z.string().min(8, 'La contraseña debe tener al menos 8 caracteres'),
  name: z.string().trim().min(2, 'Escribe el nombre'),
  role: z.enum(STAFF_ROLES, { errorMap: () => ({ message: 'Elige un rol válido (DESIGNER o ADMIN)' }) }),
});

export const userParams = z.object({ id: z.string().min(1) });
