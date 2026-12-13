import { RequestHandler, Router } from 'express';

/** Cuerpo mínimo y estable del endpoint de salud. */
interface HealthResponse {
  status: string;
}

/**
 * Atiende la comprobación de vida del proceso.
 *
 * Este endpoint solo confirma que la aplicación HTTP puede responder. No
 * consulta bases de datos, brokers ni servicios remotos: una dependencia
 * externa caída no debe reiniciar innecesariamente un proceso que todavía
 * está vivo. Las comprobaciones de disponibilidad se modelan por separado.
 */
export const healthHandler: RequestHandler = (_request, response): void => {
  const body: HealthResponse = { status: 'ok' };

  response
    .status(200)
    .set('Cache-Control', 'no-store')
    .json(body);
};

/**
 * Construye un router independiente para facilitar su montaje y sus pruebas.
 * La factoría evita compartir estado mutable entre distintas instancias de la
 * aplicación, algo especialmente útil en pruebas de integración con Supertest.
 *
 * @returns Router de Express con la operación GET /health registrada.
 */
export function createHealthRouter(): Router {
  const router = Router();

  router.get('/health', healthHandler);

  return router;
}

/** Instancia lista para montar cuando la aplicación no necesita configuración. */
export const healthRouter = createHealthRouter();

export default healthRouter;