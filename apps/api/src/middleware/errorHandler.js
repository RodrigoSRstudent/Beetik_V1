import { HttpError } from '../utils/httpError.js';
import { env } from '../config/env.js';

export const notFoundHandler = (req, _res, next) => {
  next(new HttpError(404, `Ruta no encontrada: ${req.method} ${req.originalUrl}`));
};

// Formato uniforme de error: { error: { message, details? } }
// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, _req, res, _next) => {
  const status = err.status || 500;
  if (status >= 500) console.error(err);

  res.status(status).json({
    error: {
      message: status >= 500 && env.NODE_ENV === 'production' ? 'Error interno del servidor' : err.message,
      ...(err.details ? { details: err.details } : {}),
    },
  });
};
