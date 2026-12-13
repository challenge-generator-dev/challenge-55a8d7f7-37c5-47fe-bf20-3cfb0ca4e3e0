import {
  CreateProductRequest,
  UpdateProductRequest,
} from '../models/product-input.model';
import { ProductListQuery } from '../models/product-list-query.model';

/**
 * Token con el que la composición de la aplicación registra el validador de
 * consultas del catálogo. Permite sustituirlo en pruebas sin acoplar el
 * router a una clase concreta.
 */
export const CATALOG_REQUEST_VALIDATOR_PORT = Symbol('CatalogRequestValidatorPort');

/**
 * Token de inyección del validador de cuerpos de escritura del catálogo.
 */
export const PRODUCT_PAYLOAD_VALIDATOR_PORT = Symbol('ProductPayloadValidatorPort');

/**
 * Puerto de validación de las entradas de lectura del catálogo.
 *
 * Vive en el dominio porque la regla "la entrada no confiable se normaliza
 * antes de llegar al caso de uso" es una decisión de negocio, no un detalle de
 * Express. El adaptador HTTP entrega el valor crudo (query string o params) y
 * recibe objetos de dominio ya seguros, o un ValidationError con detalles por
 * campo que el manejador centralizado traduce al contrato público de errores.
 */
export interface CatalogRequestValidatorPort {
  /**
   * Normaliza paginación y filtros de texto de un listado.
   *
   * @param raw Valor crudo recibido desde el adaptador de entrada.
   * @returns La consulta de dominio lista para el caso de uso.
   */
  validateListQuery(raw: unknown): ProductListQuery;

  /**
   * Valida y normaliza el identificador de un producto.
   *
   * @param raw Valor crudo del parámetro de ruta.
   * @returns El identificador normalizado.
   */
  validateProductId(raw: unknown): string;
}

/**
 * Puerto de validación de los cuerpos de creación y actualización.
 *
 * Se mantiene separado del validador de consultas para que cada adaptador
 * implemente solo la parte que necesita y para que los comandos de escritura
 * dependan de una abstracción propia, sin conocer el formato del transporte.
 */
export interface ProductPayloadValidatorPort {
  /**
   * Valida el cuerpo de alta de un producto.
   *
   * @param raw Cuerpo crudo de la petición.
   * @returns La solicitud de creación ya validada.
   */
  validateCreateProductPayload(raw: unknown): CreateProductRequest;

  /**
   * Valida el cuerpo de reemplazo de un producto existente.
   *
   * @param raw Cuerpo crudo de la petición.
   * @returns La solicitud de actualización ya validada.
   */
  validateUpdateProductPayload(raw: unknown): UpdateProductRequest;
}

/**
 * Comprueba en tiempo de ejecución que un valor cumple el puerto de consultas.
 * Evita registrar en la composición un validador incompleto y fallar recién al
 * atender la primera petición.
 *
 * @param value Valor a inspeccionar.
 * @returns true si expone los dos métodos del contrato.
 */
export function isCatalogRequestValidatorPort(
  value: unknown,
): value is CatalogRequestValidatorPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.validateListQuery === 'function' &&
    typeof candidate.validateProductId === 'function'
  );
}

/**
 * Comprueba en tiempo de ejecución que un valor cumple el puerto de payloads.
 *
 * @param value Valor a inspeccionar.
 * @returns true si expone ambos validadores de escritura.
 */
export function isProductPayloadValidatorPort(
  value: unknown,
): value is ProductPayloadValidatorPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.validateCreateProductPayload === 'function' &&
    typeof candidate.validateUpdateProductPayload === 'function'
  );
}