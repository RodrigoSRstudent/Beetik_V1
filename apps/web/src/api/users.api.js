import { api } from './client.js';

// Todas estas llamadas solo funcionan con sesión de ADMIN.

// Lista de cuentas: [{ id, name, email, role }]
export const listUsers = () => api('/admin/users').then((r) => r.data);

// Crea una cuenta de diseñador o administrador.
export const createStaffAccount = (data) =>
  api('/admin/users', { method: 'POST', body: data }).then((r) => r.user);

// Elimina una cuenta. El servidor responde 204 (sin contenido) o un error con el motivo.
export const deleteUser = (id) => api(`/admin/users/${encodeURIComponent(id)}`, { method: 'DELETE' });
