import { PrismaClient } from '@prisma/client';

// Una sola instancia compartida por todo el backend.
export const prisma = new PrismaClient();
