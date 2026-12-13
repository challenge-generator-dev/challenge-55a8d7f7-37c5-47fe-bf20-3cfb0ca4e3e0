/**
 * DTO de respuesta que expone la representación pública de un producto.
 *
 * Se declara de forma independiente de la entidad de dominio para que cambios
 * internos del catálogo no alteren accidentalmente el contrato HTTP.
 */
export interface ProductResponseDto {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
}

/** Parámetros de consulta aceptados por el endpoint de listado. */
export interface ProductListQueryDto {
  page?: number;
  pageSize?: number;
  category?: string;
  search?: string;
}

/** Respuesta paginada del catálogo, incluidos sus metadatos de navegación. */
export interface ProductPageResponseDto {
  items: ProductResponseDto[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

/** Cuerpo esperado para registrar un producto. */
export interface CreateProductRequestDto {
  name: string;
  price: number;
  stock: number;
  category: string;
}

/** Cuerpo esperado para reemplazar los atributos editables de un producto. */
export interface UpdateProductRequestDto {
  name: string;
  price: number;
  stock: number;
  category: string;
}

/** Detalle de validación asociado a un campo de la solicitud. */
export interface FieldErrorDto {
  field: string;
  message: string;
}

/** Contrato público y uniforme de las respuestas de error. */
export interface HttpErrorResponseDto {
  status: number;
  code: string;
  message: string;
  details?: FieldErrorDto[];
}

/** Respuesta mínima del endpoint de salud. */
export interface HealthResponseDto {
  status: string;
}

export type ProductDto = ProductResponseDto;
export type ProductResponse = ProductResponseDto;
export type ProductPageDto = ProductPageResponseDto;
export type ProductPageResponse = ProductPageResponseDto;
export type ProductListResponse = ProductPageResponseDto;
export type CreateProductDto = CreateProductRequestDto;
export type CreateProductPayloadDto = CreateProductRequestDto;
export type UpdateProductDto = UpdateProductRequestDto;
export type UpdateProductPayloadDto = UpdateProductRequestDto;

/**
 * Comprueba que un valor pueda tratarse como un objeto JSON de propiedades
 * arbitrarias. Los arreglos y null se descartan porque no son payloads válidos.
 */
export function isObjectRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}