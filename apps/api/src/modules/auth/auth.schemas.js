import { z } from 'zod';

export const registerSchema = z.object({
  email: z.string().email('Correo inválido').toLowerCase(),
  password: z.string().min(8, 'La contraseña debe tener al menos 8 caracteres'),
  name: z.string().trim().min(2, 'Escribe tu nombre'),
});

export const loginSchema = z.object({
  email: z.string().email('Correo inválido').toLowerCase(),
  password: z.string().min(1, 'Escribe tu contraseña'),
});
