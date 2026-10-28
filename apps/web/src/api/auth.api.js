import { api } from './client.js';

export const login = (credentials) => api('/auth/login', { method: 'POST', body: credentials });
export const register = (data) => api('/auth/register', { method: 'POST', body: data });
export const getMe = () => api('/auth/me').then((r) => r.user);
