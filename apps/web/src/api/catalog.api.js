import { api } from './client.js';

export const getCategories = () => api('/categories').then((r) => r.data);
export const getProducts = ({ category, search } = {}) => api('/products', { params: { category, search } }).then((r) => r.data);
export const getProduct = (id) => api(`/products/${id}`).then((r) => r.data);
