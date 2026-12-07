import { api } from './client.js';

export const listCategories = () => api('/categories').then((r) => r.data);
export const createProduct = (data) => api('/products', { method: 'POST', body: data }).then((r) => r.data);