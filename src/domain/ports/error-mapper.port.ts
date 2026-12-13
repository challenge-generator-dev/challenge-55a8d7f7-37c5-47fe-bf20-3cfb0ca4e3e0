import type { HttpErrorResponse } from '../models/http-error-response.model';

/**
 * Puerto de salida que define la traducción de fallos al contrato público de
 * errores de la API.
 *
 * El dominio y la aplicación dependen de esta abstracción en lugar de conocer
 * detalles de Express o del mecanismo que captura las excepciones. De este
 * modo, la capa de infraestructura puede delegar cualquier fallo recibido por
 * su middleware terminal sin acoplar la clasificación de errores al framework.
 *
 * La entrada se declara como `unknown` porque JavaScript permite lanzar
 * valores de cualquier tipo. Cada implementación debe producir siempre una
 * respuesta segura y serializable, incluso cuando el valor recibido no sea una
 * instancia de Error.
 */
export interface ErrorMapperPort {
  /**
   * Convierte un fallo en el cuerpo uniforme de una respuesta HTTP de error.
   *
   * La implementación determina el estado, el código estable, el mensaje
   * público y, cuando corresponda, los detalles por campo. Los fallos no
   * reconocidos deben quedar representados por un error genérico que no
   * exponga stacks, mensajes internos ni información sensible.
   *
   * @param error Valor capturado durante el procesamiento de una solicitud.
   * @returns El contrato de error listo para que un adaptador lo serialice.
   */
  map(error: unknown): HttpErrorResponse;
}