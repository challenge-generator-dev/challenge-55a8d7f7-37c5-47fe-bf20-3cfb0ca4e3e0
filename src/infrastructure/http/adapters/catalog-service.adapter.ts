import { ProductCatalogService } from '../../../application/services/product-catalog.service';
import { CatalogServicePort } from '../../../domain/ports/catalog-service.port';

/**
 * Adaptador de infraestructura que expone el caso de uso de consulta como puerto.
 *
 * La lógica de listado y detalle vive únicamente en ProductCatalogService (capa de
 * aplicación). Este adaptador no reimplementa esas operaciones: entrega la instancia
 * del caso de uso como CatalogServicePort para que los controladores HTTP la consuman.
 */
export class CatalogServiceAdapter {
  constructor(private readonly catalogService: ProductCatalogService) {}

  /**
   * Puerto de consulta listo para inyectar en el router de catálogo.
   * Se devuelve la propia pieza de aplicación, sin envolverla ni duplicar su lógica.
   */
  get port(): CatalogServicePort {
    return toCatalogServicePort(this.catalogService);
  }
}

/**
 * Convierte el caso de uso de consulta en el puerto que espera la capa HTTP.
 * ProductCatalogService ya implementa CatalogServicePort, por lo que la conversión
 * es directa y no introduce comportamiento nuevo.
 */
export function toCatalogServicePort(service: ProductCatalogService): CatalogServicePort {
  return service;
}

export function createCatalogServiceAdapter(
  catalogService: ProductCatalogService,
): CatalogServiceAdapter {
  return new CatalogServiceAdapter(catalogService);
}