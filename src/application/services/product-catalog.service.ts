// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ProductNotFoundError } from '../../domain/errors/product-not-found.error';
import { ProductListQuery } from '../../domain/models/product-list-query.model';
import { ProductPage } from '../../domain/models/product-page.model';
import { Product } from '../../domain/models/product.model';
import { CatalogServicePort } from '../../domain/ports/catalog-service.port';
import { ProductRepositoryPort } from '../../domain/ports/product-repository.port';

/**
 * Vista de lectura del repositorio que necesita este caso de uso.
 *
 * Mantener el contrato estrecho evita que el servicio de aplicación dependa
 * de las operaciones de escritura ni de los detalles del adaptador concreto.
 */
interface ProductCatalogRepositoryReader {
  findAll(query: ProductListQuery): Promise<ProductPage>;
  findById(id: string): Promise<Product | null | undefined>;
}

/**
 * Implementa los casos de uso de consulta del catálogo de productos.
 *
 * La clase no conoce Express ni el mecanismo de persistencia: recibe el
 * puerto del repositorio por constructor y devuelve siempre modelos del
 * dominio. Las decisiones sobre formato HTTP y traducción de errores quedan
 * fuera de esta capa.
 */
export class ProductCatalogService implements CatalogServicePort {
  private readonly productRepository: ProductCatalogRepositoryReader;

  constructor(productRepository: ProductRepositoryPort) {
    this.productRepository = productRepository as unknown as ProductCatalogRepositoryReader;
  }

  /**
   * Ejecuta el listado paginado con la consulta ya validada por el adaptador
   * de entrada y conserva la página construida por el repositorio.
   */
  async listProducts(query: ProductListQuery): Promise<ProductPage> {
    throw new Error('TODO(reto): listProducts');
  }

  /**
   * Recupera un producto por su identificador.
   *
   * La ausencia se expresa con el error de dominio correspondiente para que
   * el manejador HTTP pueda traducirla a una respuesta 404 uniforme.
   */
  async getProductById(id: string): Promise<Product> {
    throw new Error('TODO(reto): getProductById');
  }
}