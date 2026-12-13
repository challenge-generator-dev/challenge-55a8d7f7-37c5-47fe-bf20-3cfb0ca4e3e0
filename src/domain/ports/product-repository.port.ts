import { ProductListQuery } from '../models/product-list-query.model';
import { ProductPage } from '../models/product-page.model';
import { Product } from '../models/product.model';

/**
 * Token de inyección del repositorio de productos. La composición de la
 * aplicación lo asocia a la implementación concreta (en memoria para el reto,
 * una base de datos en un escenario real) sin que los casos de uso cambien.
 */
export const PRODUCT_REPOSITORY_PORT = Symbol('ProductRepositoryPort');

/**
 * Identificador estable de un producto dentro del catálogo. Se deriva de la
 * entidad para que un cambio en el tipo del id se propague a todo el contrato.
 */
export type ProductId = Product['id'];

/**
 * Puerto de persistencia del lado de lectura del catálogo.
 *
 * El dominio define el contrato y la infraestructura lo implementa. La
 * paginación y los filtros se resuelven dentro del puerto para que el caso de
 * uso no conozca el mecanismo de almacenamiento ni tenga que recorrer
 * colecciones por su cuenta; además, así las pruebas pueden sustituirlo por un
 * doble en memoria sin levantar Express ni una base de datos.
 */
export interface ProductRepositoryPort {
  /**
   * Recupera una página de productos aplicando filtros y paginación.
   *
   * @param query Consulta normalizada por el caso de uso.
   * @returns La página de resultados con sus metadatos de navegación.
   */
  findAll(query: ProductListQuery): Promise<ProductPage>;

  /**
   * Busca un producto por su identificador.
   *
   * Devuelve null o undefined cuando no existe: el caso de uso traduce esa
   * ausencia a la semántica pública de producto inexistente, de modo que el
   * repositorio no necesita conocer los errores HTTP.
   *
   * @param id Identificador del producto buscado.
   * @returns El producto encontrado o un valor nulo.
   */
  findById(id: ProductId): Promise<Product | null | undefined>;
}

/**
 * Verifica en tiempo de ejecución que un valor cumple el contrato mínimo del
 * repositorio. Es útil en la composición para fallar con un mensaje claro
 * antes de empezar a atender peticiones.
 *
 * @param value Valor a inspeccionar.
 * @returns true si expone findAll y findById como funciones.
 */
export function isProductRepositoryPort(
  value: unknown,
): value is ProductRepositoryPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.findAll === 'function' &&
    typeof candidate.findById === 'function'
  );
}