import { ProductCatalogService } from '../application/services/product-catalog.service';
import { ProductNotFoundError } from '../domain/errors/product-not-found.error';
import { ProductListQuery } from '../domain/models/product-list-query.model';
import { ProductPage } from '../domain/models/product-page.model';
import { Product } from '../domain/models/product.model';
import { ProductRepositoryPort } from '../domain/ports/product-repository.port';

interface ProductRepositoryDouble {
  findAll: jest.Mock<Promise<ProductPage>, [ProductListQuery]>;
  findById: jest.Mock<Promise<Product | null>, [string]>;
}

function createProductRepositoryDouble(): ProductRepositoryDouble {
  return {
    findAll: jest.fn<Promise<ProductPage>, [ProductListQuery]>(),
    findById: jest.fn<Promise<Product | null>, [string]>(),
  };
}

function createService(repository: ProductRepositoryDouble): ProductCatalogService {
  return new ProductCatalogService(repository as unknown as ProductRepositoryPort);
}

const sampleProduct: Product = {
  id: 'prod-1',
  name: 'Teclado mecánico',
  price: 250000,
  stock: 8,
  category: 'perifericos',
};

describe('ProductCatalogService', () => {
  it('lista el catalogo con la consulta validada', async () => {
    const repository = createProductRepositoryDouble();
    const service = createService(repository);
    const query: ProductListQuery = {
      page: 2,
      pageSize: 5,
      category: 'perifericos',
      search: 'teclado',
    };
    const expectedPage: ProductPage = {
      items: [sampleProduct],
      page: 2,
      pageSize: 5,
      totalItems: 6,
      totalPages: 2,
    };
    repository.findAll.mockResolvedValue(expectedPage);

    const result = await service.listProducts(query);

    expect(result).toBe(expectedPage);
    expect(result.page).toBe(2);
    expect(result.pageSize).toBe(5);
    expect(result.totalItems).toBe(6);
    expect(result.totalPages).toBe(2);
    expect(repository.findAll).toHaveBeenCalledTimes(1);
    expect(repository.findAll).toHaveBeenCalledWith(query);
  });

  it('devuelve una pagina vacia cuando no hay productos', async () => {
    const repository = createProductRepositoryDouble();
    const service = createService(repository);
    const query: ProductListQuery = { page: 3, pageSize: 10, search: 'inexistente' };
    const emptyPage: ProductPage = {
      items: [],
      page: 3,
      pageSize: 10,
      totalItems: 0,
      totalPages: 0,
    };
    repository.findAll.mockResolvedValue(emptyPage);

    const result = await service.listProducts(query);

    expect(result).toBe(emptyPage);
    expect(result.items).toEqual([]);
    expect(result.totalItems).toBe(0);
    expect(result.totalPages).toBe(0);
    expect(repository.findAll).toHaveBeenCalledTimes(1);
  });

  it('obtiene el detalle de un producto existente', async () => {
    const repository = createProductRepositoryDouble();
    const service = createService(repository);
    repository.findById.mockResolvedValue(sampleProduct);

    const result = await service.getProductById('prod-1');

    expect(result).toBe(sampleProduct);
    expect(repository.findById).toHaveBeenCalledTimes(1);
    expect(repository.findById).toHaveBeenCalledWith('prod-1');
  });

  it('informa un producto inexistente', async () => {
    const repository = createProductRepositoryDouble();
    const service = createService(repository);
    repository.findById.mockResolvedValue(null);

    let capturedError: unknown;
    try {
      await service.getProductById('prod-404');
    } catch (error) {
      capturedError = error;
    }

    expect(capturedError).toBeInstanceOf(ProductNotFoundError);

    const errorRecord = (capturedError ?? {}) as Record<string, unknown>;
    const exposesIdentifier =
      (capturedError instanceof Error && capturedError.message.includes('prod-404')) ||
      Object.values(errorRecord).includes('prod-404');
    expect(exposesIdentifier).toBe(true);
    expect(repository.findById).toHaveBeenCalledTimes(1);
    expect(repository.findById).toHaveBeenCalledWith('prod-404');
  });
});