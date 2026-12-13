import { FieldError } from '../models/http-error-response.model';

/**
 * Código estable con el que el manejador centralizado identifica los rechazos
 * de validación. Forma parte del contrato público de errores de la API.
 */
export const VALIDATION_ERROR_CODE = 'VALIDATION_ERROR';

/**
 * Error de dominio que representa una solicitud con datos inválidos.
 *
 * Transporta el detalle por campo para que el adaptador HTTP pueda responder
 * 400 con un cuerpo uniforme sin conocer las reglas que fallaron. Vive en el
 * dominio: no importa Express ni decide cómo se serializa la respuesta.
 */
export class ValidationError extends Error {
  /** Código de estado HTTP asociado a este error. */
  readonly status = 400;

  /** Alias de status para adaptadores que nombran así el código HTTP. */
  readonly statusCode = 400;

  /** Código estable y legible por máquina del error. */
  readonly code = VALIDATION_ERROR_CODE;

  /** Detalle por campo; vacío cuando el error no se puede atribuir a campos. */
  readonly details: FieldError[];

  /**
   * Crea el error a partir de un mensaje y, opcionalmente, del detalle por
   * campo. También admite recibir primero el detalle para facilitar su uso
   * desde validadores que acumulan errores antes de lanzar.
   *
   * @param message Mensaje seguro que verá el cliente.
   * @param details Detalle por campo que explica el rechazo.
   */
  constructor(message: string, details?: FieldError[]);
  constructor(details: FieldError[], message?: string);
  constructor(
    messageOrDetails: string | FieldError[] = 'La solicitud contiene datos inválidos.',
    detailsOrMessage: FieldError[] | string = [],
  ) {
    const resolvedMessage =
      typeof messageOrDetails === 'string'
        ? messageOrDetails
        : typeof detailsOrMessage === 'string' && detailsOrMessage.trim().length > 0
          ? detailsOrMessage
          : 'La solicitud contiene datos inválidos.';

    super(resolvedMessage);

    this.name = 'ValidationError';
    this.details = Array.isArray(messageOrDetails)
      ? [...messageOrDetails]
      : Array.isArray(detailsOrMessage)
        ? [...detailsOrMessage]
        : [];

    Object.setPrototypeOf(this, new.target.prototype);
  }

  /**
   * Indica si el error lleva desglose por campo para incluir en la respuesta.
   *
   * @returns true cuando existe al menos un detalle.
   */
  hasDetails(): boolean {
    return this.details.length > 0;
  }

  /**
   * Devuelve una copia del detalle para que el adaptador HTTP no pueda mutar
   * el estado interno del error al construir la respuesta.
   *
   * @returns Copia defensiva de los errores por campo.
   */
  toFieldErrors(): FieldError[] {
    return this.details.map((detail) => ({ field: detail.field, message: detail.message }));
  }
}

/**
 * Type guard para distinguir este error de dominio de fallos desconocidos en
 * el manejador centralizado, sin depender de instanceof sobre clases
 * reempaquetadas por el transpilador.
 *
 * @param error Valor capturado en un bloque catch.
 * @returns true si el valor es un ValidationError.
 */
export function isValidationError(error: unknown): error is ValidationError {
  return error instanceof ValidationError;
}