// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Router } from 'express';
import { ProductListQuery } from '../../../domain/models/product-list-query.model';
import { CatalogServicePort } from '../../../domain/ports/catalog-service.port';
import { asyncHandler } from '../../../shared/async-handler';

/**
 * Contrato mínimo que el router necesita del validador de entradas.
 */
export interface CatalogRequestValidatorPort {
  validateListQuery(raw: unknown): ProductListQuery;
  validateProductId(raw: unknown): string;
}

/**
 * Dependencias de los adaptadores HTTP de consulta.
 */
export interface CatalogRouterDependencies {
  catalogService: CatalogServicePort;
  requestValidator: CatalogRequestValidatorPort;
}

/**
 * Construye las rutas de consulta del catálogo.
 *
 * Los handlers sólo extraen entradas, validan, delegan en el caso de uso y
 * serializan la respuesta exitosa. Cualquier rechazo se entrega a next para
 * que el middleware centralizado construya el error HTTP.
 */
export function createCatalogRouter(deps: CatalogRouterDependencies): Router {
  const router = Router();

  router.get(
    '/products',
    asyncHandler(async (req, res) => {
      throw new Error('TODO(reto): get');
    }),
  );

  router.get(
    '/products/:id',
    asyncHandler(async (req, res) => {
      throw new Error('TODO(reto): get');
    }),
  );

  return router;
}

/**
 * Router de consulta del catálogo montado por la aplicación.
 * Se construye sin dependencias concretas; la composición real lo reemplaza.
 */
export const catalogRouter: Router = Router();