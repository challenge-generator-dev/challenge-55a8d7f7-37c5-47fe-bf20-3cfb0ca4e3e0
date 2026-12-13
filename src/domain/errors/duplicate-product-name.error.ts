import { normalizeProductName } from '../models/product-input.model';

/**
 * Error de dominio que protege la unicidad del nombre de los productos.
 *
 * La regla de comparación no distingue mayúsculas ni espacios sobrantes. El
 * error conserva el nombre recibido para que los adaptadores puedan construir
 * mensajes, registros o detalles de respuesta sin repetir esa normalización.
 */
export class DuplicateProductNameError extends Error {
  /** Código HTTP asociado al conflicto con el estado actual del catálogo. */
  readonly status = 409;

  /** Alias explícito del código HTTP para consumidores del contrato de error. */
  readonly statusCode = 409;

  /** Código estable que permite distinguir este conflicto de otros errores. */
  readonly code = 'DUPLICATE_PRODUCT_NAME';

  /** Nombre original que produjo el conflicto de unicidad. */
  readonly productName: string;

  /** Nombre normalizado usado para comparar contra el catálogo existente. */
  readonly normalizedName: string;

  /**
   * Crea el error a partir del nombre que ya está siendo utilizado.
   *
   * @param productName Nombre recibido en la operación de escritura.
   */
  constructor(productName: string) {
    const normalizedName = normalizeProductName(productName);

    super(`Ya existe un producto con el nombre "${normalizedName}".`);

    this.name = 'DuplicateProductNameError';
    this.productName = productName;
    this.normalizedName = normalizedName;

    Object.setPrototypeOf(this, new.target.prototype);
  }
}