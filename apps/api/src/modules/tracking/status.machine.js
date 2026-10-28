// Fuente única de verdad de los estados y sus transiciones válidas (B8.13).
// Frontend (cliente y diseñador) y backend usan estos mismos nombres (ver docs/ESTADOS.md).

export const STATUS_LABELS = {
  RECEIVED: 'Solicitud recibida',
  IN_REVIEW: 'En revisión',
  INFO_REQUIRED: 'Información requerida',
  REQUIREMENTS_APPROVED: 'Requerimientos aprobados',
  DESIGN_IN_PROGRESS: 'Diseño en proceso',
  AWAITING_CLIENT_APPROVAL: 'Esperando aprobación del cliente',
  CHANGES_REQUESTED: 'Cambios solicitados',
  DESIGN_APPROVED: 'Diseño aprobado',
  IN_PRODUCTION: 'En fabricación',
  QUALITY_CONTROL: 'Control de calidad',
  READY_FOR_DELIVERY: 'Listo para entrega',
  DELIVERED: 'Entregado',
  PAUSED: 'Pausada',
  REJECTED: 'Rechazada',
};

// estado actual → estados a los que puede pasar
export const TRANSITIONS = {
  RECEIVED: ['IN_REVIEW'],
  IN_REVIEW: ['INFO_REQUIRED', 'REQUIREMENTS_APPROVED', 'PAUSED', 'REJECTED'],
  INFO_REQUIRED: ['IN_REVIEW'], // el cliente responde y vuelve a revisión (B5.9)
  REQUIREMENTS_APPROVED: ['DESIGN_IN_PROGRESS'],
  DESIGN_IN_PROGRESS: ['AWAITING_CLIENT_APPROVAL', 'PAUSED'],
  AWAITING_CLIENT_APPROVAL: ['DESIGN_APPROVED', 'CHANGES_REQUESTED'],
  CHANGES_REQUESTED: ['DESIGN_IN_PROGRESS'],
  DESIGN_APPROVED: ['IN_PRODUCTION'], // B6.10: requiere versión aprobada
  IN_PRODUCTION: ['QUALITY_CONTROL'],
  QUALITY_CONTROL: ['READY_FOR_DELIVERY', 'IN_PRODUCTION'], // reimpresión si falla el control
  READY_FOR_DELIVERY: ['DELIVERED'],
  DELIVERED: [],
  PAUSED: ['IN_REVIEW', 'DESIGN_IN_PROGRESS'],
  REJECTED: [],
};

// Quién puede ejecutar cada transición. CLIENT solo aprueba/pide cambios y responde aclaraciones.
const CLIENT_ONLY = new Set(['AWAITING_CLIENT_APPROVAL->DESIGN_APPROVED', 'AWAITING_CLIENT_APPROVAL->CHANGES_REQUESTED']);

export const STAFF_ROLES = ['DESIGNER', 'ADMIN'];

export function canTransition(from, to) {
  return (TRANSITIONS[from] || []).includes(to);
}

export function canRoleTransition(role, from, to) {
  if (!canTransition(from, to)) return false;
  const key = `${from}->${to}`;
  if (CLIENT_ONLY.has(key)) return role === 'CLIENT';
  return STAFF_ROLES.includes(role);
}
