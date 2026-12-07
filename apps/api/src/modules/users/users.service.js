import { prisma } from '../../db/prisma.js';
import { conflict, forbidden, notFound } from '../../utils/httpError.js';
import { createAccount, publicUser } from '../auth/auth.service.js';
import { canCreateRole, deleteBlockReason } from '../auth/roles.policy.js';

// Crea una cuenta de personal (DESIGNER o ADMIN). "actor" es quien hace la petición (req.user).
export async function createStaffAccount(actor, data) {
  // La ruta ya exige ser ADMIN; la regla también vive aquí por si otra ruta llama a esta función.
  if (!canCreateRole(actor.role, data.role)) {
    throw forbidden('No tienes permiso para crear cuentas con ese rol');
  }
  const user = await createAccount(data);
  return { user: publicUser(user) };
}

// Lista las cuentas para el Panel interno. Con "select" solo salen estos campos:
// la contraseña cifrada nunca se envía al navegador.
// Orden: ADMIN, DESIGNER, CLIENT (el orden de las enumeraciones sigue su declaración en el esquema).
export async function listUsers() {
  return prisma.user.findMany({
    select: { id: true, name: true, email: true, role: true },
    orderBy: [{ role: 'desc' }, { name: 'asc' }],
  });
}

const BLOCK_ERRORS = {
  NOT_ADMIN: () => forbidden('No tienes permiso para eliminar cuentas'),
  SELF: () => forbidden('No puedes eliminar tu propia cuenta'),
  LAST_ADMIN: () => conflict('No se puede eliminar al último administrador'),
};

// Elimina una cuenta. Las reglas de negocio están en deleteBlockReason (roles.policy.js).
// Se hace dentro de una transacción "Serializable" para que dos administradores que se eliminan
// entre sí a la vez no puedan dejar el sistema sin administradores.
export async function deleteUser(actor, targetId) {
  try {
    await prisma.$transaction(
      async (tx) => {
        const target = await tx.user.findUnique({ where: { id: targetId }, select: { id: true, role: true } });
        if (!target) throw notFound('Usuario no encontrado');

        const adminCount = target.role === 'ADMIN' ? await tx.user.count({ where: { role: 'ADMIN' } }) : 0;
        const reason = deleteBlockReason({ actor, target, adminCount });
        if (reason) throw BLOCK_ERRORS[reason]();

        await tx.user.delete({ where: { id: target.id } });
      },
      { isolationLevel: 'Serializable' },
    );
  } catch (err) {
    // P2003: la base de datos impide borrar una cuenta con pedidos, mensajes, conversaciones, etc.
    if (err.code === 'P2003') {
      throw conflict('No se puede eliminar esta cuenta porque ya tiene actividad registrada (pedidos, mensajes o conversaciones).');
    }
    // P2034: dos operaciones chocaron a la vez; basta con intentarlo de nuevo.
    if (err.code === 'P2034') {
      throw conflict('Hubo un conflicto al eliminar la cuenta. Inténtalo de nuevo.');
    }
    throw err;
  }
}
