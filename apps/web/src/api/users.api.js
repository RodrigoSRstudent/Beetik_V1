import { api } from './client.js';

// Crea una cuenta de diseñador o administrador. Solo funciona con sesión de ADMIN.
export const createStaffAccount = (data) =>
  api('/admin/users', { method: 'POST', body: data }).then((r) => r.user);
