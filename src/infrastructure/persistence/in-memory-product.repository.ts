import { randomUUID } from 'node:crypto';

import { DuplicateProductNameError } from '../../domain/errors/duplicate-product-name.error';
import { ProductNotFoundError } from '../../domain/errors/product-not-found.error';
import { Product } from '../../domain/models/product.model';
import {
  ProductDraft,
  areProductNamesEqual,
  toProductDraft,
} from '../../domain/models/product-input.model';
import {
  ProductListQuery,
  normalizeProductListQuery,
} from '../../domain/models/product-list-query.model';
import {
  ProductPage,
  buildProductPage,
} from '../../domain/models/product-page.model';
import { ProductRepositoryPort } from '../../domain/ports/product-repository.port';
import { seedProducts } from './seed-products';

/**
 * Adaptador de persistencia que mantiene el catálogo en memoria.
 *
 * La colección pertenece a cada instancia, por lo que las pruebas y las
 * aplicaciones creadas en un mismo proceso no comparten altas, bajas ni
 * modificaciones. Todas las lecturas devuelven copias para impedir que un
 * consumidor altere el almacén sin pasar por las operaciones del puerto.
 */
export class InMemoryProductRepository implements ProductRepositoryPort {
  private products: Product[];

  constructor(initialProducts: readonly Product[] = seedProducts) {
    this.products = initialProducts.map((product) => ({ ...product }));
  }

  /**
   * Aplica filtros y paginación sobre el catálogo conservando el orden de
   * inserción. La categoría se compara sin distinguir mayúsculas y la búsqueda
   * se realiza sobre el nombre del producto.
   */
  async findAll(query: ProductListQuery = {}): Promise<ProductPage> {
    const normalizedQuery = normalizeProductListQuery(query);
    const categoryFilter = normalizedQuery.category?.toLowerCase();
    const searchFilter = normalizedQuery.search?.toLowerCase();

    const filteredProducts = this.products.filter((product) => {
      const matchesCategory =
        categoryFilter === undefined ||
        product.category.trim().toLowerCase() === categoryFilter;

      const matchesSearch =
        searchFilter === undefined ||
        product.name.toLowerCase().includes(searchFilter);

      return matchesCategory && matchesSearch;
    });

    const offset =
      (normalizedQuery.page - 1) * normalizedQuery.pageSize;
    const items = filteredProducts
      .slice(offset, offset + normalizedQuery.pageSize)
      .map((product) => ({ ...product }));

    return buildProductPage(
      items,
      normalizedQuery.page,
      normalizedQuery.pageSize,
      filteredProducts.length,
    );
  }

  /**
   * Busca un producto por su identificador exacto.
   */
  async findById(id: string): Promise<Product | null> {
    const product = this.products.find((candidate) => candidate.id === id);

    return product ? { ...product } : null;
  }

  /**
   * Indica si un nombre ya está ocupado, opcionalmente ignorando el producto
   * que se está actualizando.
   */
  async existsByName(name: string, excludedId?: string): Promise<boolean> {
    return this.products.some(
      (product) =>
        product.id !== excludedId &&
        areProductNamesEqual(product.name, name),
    );
  }

  /**
   * Registra un producto nuevo después de comprobar la unicidad del nombre.
   */
  async create(input: ProductDraft): Promise<Product> {
    const draft = toProductDraft(input);

    this.ensureUniqueName(draft.name);

    const product: Product = {
      id: randomUUID(),
      name: draft.name,
      price: draft.price,
      stock: draft.stock,
      category: draft.category,
    };

    this.products.push(product);

    return { ...product };
  }

  /**
   * Reemplaza los atributos modificables de un producto existente.
   */
  async update(id: string, input: ProductDraft): Promise<Product> {
    const currentIndex = this.products.findIndex(
      (product) => product.id === id,
    );

    if (currentIndex === -1) {
      throw new ProductNotFoundError(id);
    }

    const draft = toProductDraft(input);

    this.ensureUniqueName(draft.name, id);

    const updatedProduct: Product = {
      id: this.products[currentIndex].id,
      name: draft.name,
      price: draft.price,
      stock: draft.stock,
      category: draft.category,
    };

    this.products[currentIndex] = updatedProduct;

    return { ...updatedProduct };
  }

  /**
   * Elimina un producto y falla cuando el identificador no existe, de modo que
   * la capa de aplicación pueda traducirlo al error público correspondiente.
   */
  async delete(id: string): Promise<void> {
    const currentIndex = this.products.findIndex(
      (product) => product.id === id,
    );

    if (currentIndex === -1) {
      throw new ProductNotFoundError(id);
    }

    this.products.splice(currentIndex, 1);
  }

  /**
   * Comprueba la regla de unicidad usando la comparación canónica del dominio.
   */
  private ensureUniqueName(name: string, excludedId?: string): void {
    const duplicated = this.products.some(
      (product) =>
        product.id !== excludedId &&
        areProductNamesEqual(product.name, name),
    );

    if (duplicated) {
      throw new DuplicateProductNameError(name);
    }
  }
}

export default InMemoryProductRepository;