/**
 * Error de dominio que representa la ausencia de un producto en el catálogo.
 *
 * Se lanza desde los casos de uso cuando una consulta por identificador no
 * encuentra resultados. Los adaptadores HTTP pueden traducirlo a una respuesta
 * 404 sin conocer detalles de persistencia ni del mecanismo de búsqueda.
 */
export class ProductNotFoundError extends Error {
  /** Código HTTP asociado a la ausencia del recurso. */
  readonly status = 404;

  /** Alias explícito del código HTTP para adaptadores que lo consumen así. */
  readonly statusCode = 404;

  /** Código estable y legible por máquina para identificar este fallo. */
  readonly code = 'PRODUCT_NOT_FOUND';

  /** Identificador solicitado que no tiene correspondencia en el catálogo. */
  readonly productId: string;

  /**
   * Crea el error conservando el identificador que originó la búsqueda fallida.
   *
   * @param productId Identificador solicitado por el cliente.
   */
  constructor(productId: string) {
    super(`No existe un producto con el identificador "${productId}".`);

    this.name = 'ProductNotFoundError';
    this.productId = productId;

    Object.setPrototypeOf(this, new.target.prototype);
  }
}