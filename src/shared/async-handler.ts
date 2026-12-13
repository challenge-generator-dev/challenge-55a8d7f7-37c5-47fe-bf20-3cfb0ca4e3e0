import type { NextFunction, Request, RequestHandler, Response } from 'express';

/**
 * Firma de un controlador asíncrono de Express.
 *
 * El controlador devuelve una promesa porque concentra la orquestación del
 * caso de uso; el wrapper garantiza que cualquier rechazo termine en el
 * manejador centralizado de errores en lugar de quedar sin atender.
 */
export type AsyncRequestHandler = (
  req: Request,
  res: Response,
  next: NextFunction,
) => Promise<unknown>;

/**
 * Adapta un controlador asíncrono al contrato de Express 4.
 *
 * Express 4 no observa las promesas devueltas por los handlers: sin este
 * wrapper, un `throw` dentro de una función `async` se pierde y la petición
 * queda colgada hasta agotar el tiempo de espera. La envoltura ejecuta el
 * handler, espera su promesa y delega cualquier rechazo en `next`.
 *
 * También captura errores síncronos porque la invocación se encadena con
 * `Promise.resolve().then(...)` en lugar de ejecutarse directamente.
 *
 * @param handler Controlador asíncrono del endpoint.
 * @returns Un RequestHandler estándar listo para montar en un router.
 */
export function asyncHandler(handler: AsyncRequestHandler): RequestHandler {
  return function wrappedAsyncHandler(req, res, next) {
    Promise.resolve()
      .then(() => handler(req, res, next))
      .catch((error: unknown) => {
        next(error);
      });
  };
}

export default asyncHandler;