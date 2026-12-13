import { Product } from '../../../domain/models/product.model';
import { ProductPage } from '../../../domain/models/product-page.model';
import {
  ProductPageResponseDto,
  ProductResponseDto,
} from '../dto/product.dto';

/**
 * Mapper de salida del adaptador HTTP.
 *
 * La proyección campo a campo evita filtrar propiedades internas que pudieran
 * agregarse a la entidad o al resultado del repositorio en el futuro.
 */
export class ProductResponseMapper {
  toProductResponse(product: Product): ProductResponseDto {
    return {
      id: product.id,
      name: product.name,
      price: product.price,
      stock: product.stock,
      category: product.category,
    };
  }

  toProductPageResponse(page: ProductPage): ProductPageResponseDto {
    return {
      items: page.items.map((product) => this.toProductResponse(product)),
      page: page.page,
      pageSize: page.pageSize,
      totalItems: page.totalItems,
      totalPages: page.totalPages,
    };
  }

  toProductListResponse(page: ProductPage): ProductPageResponseDto {
    return this.toProductPageResponse(page);
  }

  mapProduct(product: Product): ProductResponseDto {
    return this.toProductResponse(product);
  }

  mapProductPage(page: ProductPage): ProductPageResponseDto {
    return this.toProductPageResponse(page);
  }
}

export const productResponseMapper = new ProductResponseMapper();

export function toProductResponse(product: Product): ProductResponseDto {
  return productResponseMapper.toProductResponse(product);
}

export function toProductPageResponse(page: ProductPage): ProductPageResponseDto {
  return productResponseMapper.toProductPageResponse(page);
}

export function toProductListResponse(page: ProductPage): ProductPageResponseDto {
  return productResponseMapper.toProductPageResponse(page);
}

export function mapProductToResponse(product: Product): ProductResponseDto {
  return productResponseMapper.toProductResponse(product);
}

export function mapProductPageToResponse(page: ProductPage): ProductPageResponseDto {
  return productResponseMapper.toProductPageResponse(page);
}