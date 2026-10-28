import { badRequest } from '../utils/httpError.js';

// Valida body / query / params con un esquema zod: validate({ body: schema, query: schema })
export const validate = (schemas) => (req, _res, next) => {
  for (const part of ['body', 'query', 'params']) {
    if (!schemas[part]) continue;
    const result = schemas[part].safeParse(req[part]);
    if (!result.success) {
      return next(
        badRequest(
          'Datos inválidos',
          result.error.issues.map((i) => ({ field: i.path.join('.'), message: i.message })),
        ),
      );
    }
    // Express 5 deja query como solo lectura; guardamos lo validado en req.valid
    req.valid = { ...(req.valid || {}), [part]: result.data };
  }
  next();
};
