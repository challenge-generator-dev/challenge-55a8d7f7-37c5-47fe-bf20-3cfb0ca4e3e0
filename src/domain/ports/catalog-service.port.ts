import { Product } from '../models/product.model';
import { ProductListQuery } from '../models/product-list-query.model';
import { ProductPage } from '../models/product-page.model';

/**
 * Puerto de entrada para las operaciones de consulta del catálogo.
 *
 * Define el contrato que consumen los adaptadores de entrada, como los routers
 * HTTP, sin exponer detalles de Express ni del mecanismo de persistencia. La
 * implementación pertenece a la capa de aplicación y las dependencias de
 * infraestructura apuntan hacia esta abstracción del dominio.
 *
 * La ausencia de un producto solicitado por identificador se comunica mediante
 * ProductNotFoundError; este puerto no devuelve valores nulos para ese caso.
 */
export interface CatalogServicePort {
  /**
   * Obtiene una página de productos aplicando los filtros de la consulta.
   *
   * La implementación puede normalizar paginación y filtros, pero debe
   * conservar la semántica del contrato: la respuesta contiene los elementos
   * visibles y los metadatos necesarios para navegar el catálogo.
   *
   * @param query Filtros opcionales y parámetros de paginación solicitados.
   * @returns La página de productos que cumple la consulta.
   */
  listProducts(query: ProductListQuery): Promise<ProductPage>;

  /**
   * Resuelve el detalle de un producto a partir de su identificador.
   *
   * @param id Identificador único del producto solicitado.
   * @returns El producto encontrado dentro del catálogo.
   * @throws ProductNotFoundError Cuando ningún producto posee ese identificador.
   */
  getProductById(id: string): Promise<Product>;
}