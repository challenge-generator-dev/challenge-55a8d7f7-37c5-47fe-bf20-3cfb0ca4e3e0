// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { DuplicateProductNameError } from '../../domain/errors/duplicate-product-name.error';
import { ProductNotFoundError } from '../../domain/errors/product-not-found.error';
import { ValidationError } from '../../domain/errors/validation.error';
import {
  buildHttpErrorResponse,
  type HttpErrorResponse,
} from '../../domain/models/http-error-response.model';
import type { ErrorMapperPort } from '../../domain/ports/error-mapper.port';

const VALIDATION_ERROR_MESSAGE = 'La solicitud contiene datos inválidos.';
const PRODUCT_NOT_FOUND_MESSAGE = 'El producto solicitado no existe en el catálogo.';
const DUPLICATE_PRODUCT_NAME_MESSAGE =
  'Ya existe un producto con el mismo nombre en el catálogo.';
const INTERNAL_ERROR_MESSAGE = 'Ocurrió un error interno inesperado.';

/**
 * Traduce los errores del dominio al contrato público de la API.
 *
 * Los errores conocidos conservan un estado, un código y un mensaje estable;
 * cualquier fallo desconocido se reduce a una respuesta genérica para no
 * filtrar mensajes internos ni stack traces al cliente.
 */
export class ApiErrorMapper implements ErrorMapperPort {
  map(error: unknown): HttpErrorResponse {
    throw new Error('TODO(reto): map');
  }

  private resolveValidationMessage(error: ValidationError): string {
    throw new Error('TODO(reto): resolveValidationMessage');
  }
}