import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../../db/prisma.js';
import { env } from '../../config/env.js';
import { conflict, unauthorized } from '../../utils/httpError.js';
import { PUBLIC_REGISTRATION_ROLE } from './roles.policy.js';

export const publicUser = (u) => ({ id: u.id, email: u.email, name: u.name, role: u.role });

const signToken = (user) =>
  jwt.sign({ role: user.role }, env.JWT_SECRET, { subject: user.id, expiresIn: env.JWT_EXPIRES_IN });

// Crea una cuenta con el rol indicado. Ninguna ruta pública le pasa un rol elegido por la persona:
// register() fija CLIENT y la creación de personal pasa por users.service (solo ADMIN).
export async function createAccount({ email, password, name, role }) {
  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) throw conflict('Ya existe una cuenta con ese correo');

  const passwordHash = await bcrypt.hash(password, 10);
  try {
    return await prisma.user.create({ data: { email, name, passwordHash, role } });
  } catch (err) {
    // Dos solicitudes simultáneas con el mismo correo: la base de datos rechaza la segunda.
    if (err.code === 'P2002') throw conflict('Ya existe una cuenta con ese correo');
    throw err;
  }
}

export async function register({ email, password, name }) {
  // Las cuentas públicas siempre son CLIENT. Los diseñadores y administradores los crea un ADMIN.
  const user = await createAccount({ email, password, name, role: PUBLIC_REGISTRATION_ROLE });
  return { user: publicUser(user), token: signToken(user) };
}

export async function login({ email, password }) {
  const user = await prisma.user.findUnique({ where: { email } });
  const valid = user && (await bcrypt.compare(password, user.passwordHash));
  if (!valid) throw unauthorized('Correo o contraseña incorrectos');
  return { user: publicUser(user), token: signToken(user) };
}
