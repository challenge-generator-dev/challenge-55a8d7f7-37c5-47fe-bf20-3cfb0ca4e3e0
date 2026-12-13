import type { NextFunction, Request, Response } from 'express';

import {
  buildHttpErrorResponse,
  HttpErrorResponse,
} from '../../../domain/models/http-error-response.model';

/** Código HTTP utilizado cuando ningún router reconoce la solicitud. */
const NOT_FOUND_STATUS = 404;

/** Código público y estable para distinguir una ruta inexistente de otros 404. */
const ROUTE_NOT_FOUND_CODE = 'ROUTE_NOT_FOUND';

/**
 * Middleware terminal para solicitudes que no coincidieron con ninguna ruta.
 *
 * Debe registrarse después de todos los routers y antes del manejador central
 * de errores. No lanza una excepción porque una ruta desconocida es un fallo
 * esperado del cliente, no una condición excepcional del servidor.
 *
 * La respuesta reutiliza el mismo contrato que el resto de errores de la API
 * para que los consumidores no tengan que interpretar formatos alternativos.
 */
export function notFoundHandler(
  _request: Request,
  response: Response,
  _next: NextFunction,
): void {
  const errorResponse: HttpErrorResponse = buildHttpErrorResponse(
    NOT_FOUND_STATUS,
    ROUTE_NOT_FOUND_CODE,
    'The requested route does not exist.',
  );

  response.status(NOT_FOUND_STATUS).json(errorResponse);
}

export default notFoundHandler;