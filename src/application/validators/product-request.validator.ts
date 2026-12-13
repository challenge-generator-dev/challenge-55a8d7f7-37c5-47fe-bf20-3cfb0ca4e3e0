// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ValidationError } from '../../domain/errors/validation.error';
import { FieldError } from '../../domain/models/http-error-response.model';
import { ProductListQuery } from '../../domain/models/product-list-query.model';

const DEFAULT_PAGE = 1;
const DEFAULT_PAGE_SIZE = 20;
const MAX_PAGE_SIZE = 50;

/**
 * Valida y normaliza las entradas no confiables del catálogo antes de que
 * alcancen los casos de uso.
 *
 * Los valores de una query string llegan como texto, por lo que la paginación
 * se interpreta de forma explícita. Los filtros se recortan y los errores se
 * acumulan por campo para devolver una única ValidationError accionable.
 */
export class ProductRequestValidator {
  /**
   * Convierte los parámetros crudos de listado en una consulta segura.
   *
   * page comienza en 1 y pageSize usa 20 por defecto. El tamaño máximo es 50.
   * category y search se omiten cuando quedan vacíos tras recortarlos.
   */
  validateListQuery(raw: unknown): ProductListQuery {
    throw new Error('TODO(reto): validateListQuery');
  }

  /**
   * Valida un identificador recibido por path y elimina espacios exteriores.
   */
  validateProductId(raw: unknown): string {
    throw new Error('TODO(reto): validateProductId');
  }

  private toQueryRecord(raw: unknown): Record<string, unknown> {
    throw new Error('TODO(reto): toQueryRecord');
  }

  private parseIntegerField(
    value: unknown,
    field: string,
    fallback: number,
    minimum: number,
    maximum: number | undefined,
    details: FieldError[],
  ): number {
    throw new Error('TODO(reto): parseIntegerField');
  }

  private toInteger(value: unknown): number | null {
    throw new Error('TODO(reto): toInteger');
  }

  private parseOptionalText(
    value: unknown,
    field: string,
    details: FieldError[],
  ): string | undefined {
    throw new Error('TODO(reto): parseOptionalText');
  }
}