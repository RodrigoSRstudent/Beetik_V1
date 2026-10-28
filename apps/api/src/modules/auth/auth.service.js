import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../../db/prisma.js';
import { env } from '../../config/env.js';
import { conflict, unauthorized } from '../../utils/httpError.js';

const publicUser = (u) => ({ id: u.id, email: u.email, name: u.name, role: u.role });

const signToken = (user) =>
  jwt.sign({ role: user.role }, env.JWT_SECRET, { subject: user.id, expiresIn: env.JWT_EXPIRES_IN });

export async function register({ email, password, name }) {
  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) throw conflict('Ya existe una cuenta con ese correo');

  const passwordHash = await bcrypt.hash(password, 10);
  // Las cuentas públicas siempre son CLIENT. Los diseñadores se crean desde el seed o por un ADMIN.
  const user = await prisma.user.create({ data: { email, name, passwordHash, role: 'CLIENT' } });
  return { user: publicUser(user), token: signToken(user) };
}

export async function login({ email, password }) {
  const user = await prisma.user.findUnique({ where: { email } });
  const valid = user && (await bcrypt.compare(password, user.passwordHash));
  if (!valid) throw unauthorized('Correo o contraseña incorrectos');
  return { user: publicUser(user), token: signToken(user) };
}
