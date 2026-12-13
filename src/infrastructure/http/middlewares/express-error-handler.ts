// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type {
  ErrorRequestHandler,
  NextFunction,
  Request,
  Response,
} from 'express';
import type { ErrorMapperPort } from '../../../domain/ports/error-mapper.port';

export interface ExpressErrorHandlerDependencies {
  errorMapper: ErrorMapperPort;
}

/**
 * Middleware terminal de Express.
 *
 * Si la respuesta todavía no comenzó, delega la clasificación en el puerto
 * ErrorMapper y serializa exactamente el cuerpo resultante. Si los headers ya
 * fueron enviados, entrega el error original a Express para que cierre la
 * conexión sin intentar escribir una segunda respuesta.
 */
export function expressErrorHandler(
  dependencies: ExpressErrorHandlerDependencies,
): ErrorRequestHandler {
  throw new Error('TODO(reto): expressErrorHandler');
}