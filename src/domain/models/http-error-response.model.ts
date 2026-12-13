/**
 * Detalle puntual de un error asociado a un campo de la solicitud.
 *
 * Se usa en las respuestas de validación para que el cliente pueda señalar
 * exactamente qué dato corregir sin interpretar mensajes genéricos.
 */
export interface FieldError {
  /** Nombre del campo que originó el problema, en el vocabulario del cliente. */
  field: string;
  /** Explicación legible del motivo del rechazo para ese campo. */
  message: string;
}

/**
 * Cuerpo uniforme de todas las respuestas de error de la API.
 *
 * Ningún adaptador debe inventar otra forma: el manejador centralizado de
 * errores construye siempre esta estructura para que los consumidores tengan
 * un único contrato de fallo que procesar.
 */
export interface HttpErrorResponse {
  /** Código de estado HTTP asociado al error. */
  status: number;
  /** Código estable y legible por máquina que identifica el tipo de error. */
  code: string;
  /** Mensaje seguro para el cliente; nunca expone stack ni detalles internos. */
  message: string;
  /** Detalle por campo, presente solo cuando aporta información accionable. */
  details?: FieldError[];
}

/**
 * Fábrica de detalles de campo. Mantiene el orden y evita objetos parciales
 * cuando el mensaje viene vacío desde una regla de validación.
 *
 * @param field Campo que falló la validación.
 * @param message Motivo del fallo.
 * @returns El detalle listo para incluir en la respuesta.
 */
export function createFieldError(field: string, message: string): FieldError {
  return { field: field.trim(), message: message.trim() };
}

/**
 * Construye el cuerpo de error respetando el contrato público.
 *
 * La propiedad details solo se agrega cuando hay al menos un elemento, de
 * modo que las respuestas sin desglose no arrastren arreglos vacíos.
 *
 * @param status Código de estado HTTP.
 * @param code Código estable del error.
 * @param message Mensaje seguro para el cliente.
 * @param details Detalle opcional por campo.
 * @returns El cuerpo de error listo para serializar.
 */
export function buildHttpErrorResponse(
  status: number,
  code: string,
  message: string,
  details: FieldError[] = [],
): HttpErrorResponse {
  const response: HttpErrorResponse = { status, code, message };

  if (details.length > 0) {
    response.details = details.map((detail) => createFieldError(detail.field, detail.message));
  }

  return response;
}