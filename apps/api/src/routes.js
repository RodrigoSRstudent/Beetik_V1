import { Router } from 'express';
import { authRouter } from './modules/auth/auth.routes.js';
import { usersRouter } from './modules/users/users.routes.js';
import { catalogRouter } from './modules/catalog/catalog.routes.js';
import { chatRouter } from './modules/chat/chat.routes.js';
import { trackingRouter } from './modules/tracking/tracking.routes.js';
import { requestsRouter } from './modules/requests/requests.routes.js';
import { designerRouter } from './modules/designer/designer.routes.js';
import { materialsRouter } from './modules/materials/materials.routes.js';

// Todas las rutas cuelgan de /api (ver app.js).
// Orden importante: trackingRouter va antes que requestsRouter porque comparten el prefijo /requests.
export const apiRouter = Router();

apiRouter.get('/health', (_req, res) => res.json({ status: 'ok', time: new Date().toISOString() }));

apiRouter.use('/auth', authRouter);
apiRouter.use('/admin/users', usersRouter);
apiRouter.use(catalogRouter);
apiRouter.use(materialsRouter);
apiRouter.use(chatRouter);
apiRouter.use(trackingRouter);
apiRouter.use(requestsRouter);
apiRouter.use(designerRouter);
