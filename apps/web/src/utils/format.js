const money = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' });

// null = el producto requiere cotización (F3.3)
export const formatPrice = (value) => (value === null || value === undefined ? 'Por cotizar' : money.format(value));
