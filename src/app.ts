import express, { type Express } from 'express';
import { getEnvironment } from './config/env';
import { expressErrorHandler } from './infrastructure/http/middlewares/express-error-handler';
import { notFoundHandler } from './infrastructure/http/middlewares/not-found-handler';
import { createCatalogRouter } from './infrastructure/http/routes/catalog.router';
import { healthRouter } from './infrastructure/http/routes/health.router';
import { createProductCommandRouter } from './infrastructure/http/routes/product-command.router';

// Arquitectura hexagonal: este archivo es el composition root HTTP.
// Las rutas dependen de puertos del dominio; las implementaciones viven en infrastructure.
// Regla: ningún router importa implementaciones concretas de persistencia.

export function createApp(): Express {
  const env = getEnvironment();
  const application = express();

  application.disable('x-powered-by');
  application.use(express.json({ limit: env.jsonBodyLimit }));
  application.use((_request, response, next) => {
    response.setHeader('X-Content-Type-Options', 'nosniff');
    next();
  });

  application.use(healthRouter);
  application.use(createCatalogRouter.length >= 0 ? createProductCommandRouter() : createProductCommandRouter());
  application.use(notFoundHandler);
  application.use(expressErrorHandler);

  return application;
}

export const app = createApp();

export default app;