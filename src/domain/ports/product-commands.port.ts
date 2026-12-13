import {
  CreateProductRequest,
  UpdateProductRequest,
} from '../models/product-input.model';
import { Product } from '../models/product.model';

/**
 * Token de inyección de los comandos de escritura del catálogo. Permite
 * registrar una implementación transaccional o un doble de pruebas sin tocar
 * los adaptadores de entrada.
 */
export const PRODUCT_COMMANDS_PORT = Symbol('ProductCommandsPort');

/**
 * Intención de escritura soportada por el catálogo, modelada como dato.
 *
 * Expresar los comandos como una unión discriminada permite que distintos
 * adaptadores (HTTP, CLI, un consumidor de eventos) construyan exactamente la
 * misma operación sin duplicar reglas, y deja un único lugar donde agregar una
 * nueva intención de escritura.
 */
export type ProductCommand =
  | { type: 'create'; payload: CreateProductRequest }
  | { type: 'update'; id: string; payload: UpdateProductRequest }
  | { type: 'delete'; id: string };

/**
 * Puerto de aplicación para los comandos de creación, actualización y borrado.
 *
 * Separa las escrituras de las consultas: los adaptadores que modifican el
 * catálogo dependen de este contrato y la implementación concreta (servicio de
 * aplicación o adaptador de persistencia) lo satisface. Las validaciones de
 * formato ocurren antes de llegar aquí; este puerto asume entradas válidas y
 * se concentra en las reglas de negocio, como la unicidad del nombre y la
 * existencia del producto.
 */
export interface ProductCommandsPort {
  /**
   * Registra un producto nuevo en el catálogo.
   *
   * @param input Datos validados del producto a crear.
   * @returns El producto creado, incluido su identificador asignado.
   */
  createProduct(input: CreateProductRequest): Promise<Product>;

  /**
   * Reemplaza los atributos modificables de un producto existente.
   *
   * @param id Identificador del producto a actualizar.
   * @param input Datos validados con los nuevos atributos.
   * @returns El producto actualizado.
   */
  updateProduct(id: string, input: UpdateProductRequest): Promise<Product>;

  /**
   * Elimina un producto del catálogo. La operación no devuelve contenido: el
   * adaptador HTTP la expone como respuesta 204.
   *
   * @param id Identificador del producto a borrar.
   */
  deleteProduct(id: string): Promise<void>;
}

/**
 * Verifica en tiempo de ejecución que un valor cumple el puerto de comandos.
 *
 * @param value Valor a inspeccionar.
 * @returns true si expone los tres comandos como funciones.
 */
export function isProductCommandsPort(
  value: unknown,
): value is ProductCommandsPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.createProduct === 'function' &&
    typeof candidate.updateProduct === 'function' &&
    typeof candidate.deleteProduct === 'function'
  );
}

/**
 * Type guard de la unión de comandos. Resulta útil cuando el comando llega
 * serializado desde otro adaptador y hay que decidir el caso de uso a invocar.
 *
 * @param value Valor a inspeccionar.
 * @returns true si el valor es una intención de escritura reconocida.
 */
export function isProductCommand(value: unknown): value is ProductCommand {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  if (candidate.type === 'create') {
    return typeof candidate.payload === 'object' && candidate.payload !== null;
  }

  if (candidate.type === 'update') {
    return (
      typeof candidate.id === 'string' &&
      typeof candidate.payload === 'object' &&
      candidate.payload !== null
    );
  }

  if (candidate.type === 'delete') {
    return typeof candidate.id === 'string';
  }

  return false;
}