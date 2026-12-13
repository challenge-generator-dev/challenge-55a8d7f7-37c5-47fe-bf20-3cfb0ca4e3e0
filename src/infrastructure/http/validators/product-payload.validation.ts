import { ValidationError } from '../../../domain/errors/validation.error';
import type { FieldError } from '../../../domain/models/http-error-response.model';
import type {
  CreateProductRequest,
  UpdateProductRequest,
} from '../../../domain/models/product-input.model';

/**
 * Validación de cuerpos de creación y actualización de productos en el borde HTTP.
 *
 * Las consultas de listado y los identificadores no pasan por aquí: esa
 * responsabilidad pertenece al ProductRequestValidator de la capa de aplicación.
 */

function isObjectRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function readRequiredText(
  payload: Record<string, unknown>,
  field: 'name' | 'category',
  details: FieldError[],
): string {
  const value = payload[field];

  if (typeof value !== 'string' || value.trim().length === 0) {
    details.push({
      field,
      message:
        field === 'name'
          ? 'El nombre es obligatorio y debe ser un texto no vacío.'
          : 'La categoría es obligatoria y debe ser un texto no vacío.',
    });
    return '';
  }

  return value.trim();
}

function readPrice(payload: Record<string, unknown>, details: FieldError[]): number {
  const value = payload.price;

  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
    details.push({
      field: 'price',
      message: 'El precio debe ser un número finito mayor o igual que cero.',
    });
    return 0;
  }

  return value;
}

function readStock(payload: Record<string, unknown>, details: FieldError[]): number {
  const value = payload.stock;

  if (typeof value !== 'number' || !Number.isInteger(value) || value < 0) {
    details.push({
      field: 'stock',
      message: 'El stock debe ser un número entero mayor o igual que cero.',
    });
    return 0;
  }

  return value;
}

function toPayloadRecord(payload: unknown): Record<string, unknown> {
  if (!isObjectRecord(payload)) {
    throw new ValidationError('El cuerpo de la solicitud debe ser un objeto JSON.', [
      {
        field: 'body',
        message: 'Envía un objeto JSON con name, price, stock y category.',
      },
    ]);
  }

  return payload;
}

function parseProductAttributes(payload: unknown): CreateProductRequest {
  const record = toPayloadRecord(payload);
  const details: FieldError[] = [];

  const input: CreateProductRequest = {
    name: readRequiredText(record, 'name', details),
    price: readPrice(record, details),
    stock: readStock(record, details),
    category: readRequiredText(record, 'category', details),
  };

  if (details.length > 0) {
    throw new ValidationError('La solicitud contiene datos inválidos.', details);
  }

  return input;
}

/** Valida y normaliza el cuerpo de creación antes de invocar el caso de uso. */
export function validateCreateProductPayload(payload: unknown): CreateProductRequest {
  return { ...parseProductAttributes(payload) };
}

/** Valida y normaliza el cuerpo de actualización con las mismas reglas. */
export function validateUpdateProductPayload(payload: unknown): UpdateProductRequest {
  return { ...parseProductAttributes(payload) };
}

export const validateCreateProduct = validateCreateProductPayload;
export const validateUpdateProduct = validateUpdateProductPayload;
export const validateCreatePayload = validateCreateProductPayload;
export const validateUpdatePayload = validateUpdateProductPayload;

/**
 * Adaptador de validación de payloads para los handlers HTTP.
 * Solo valida cuerpos de escritura; no declara validación de consultas ni de identificadores.
 */
export class ProductPayloadValidator {
  validateCreateProductPayload(payload: unknown): CreateProductRequest {
    return validateCreateProductPayload(payload);
  }

  validateUpdateProductPayload(payload: unknown): UpdateProductRequest {
    return validateUpdateProductPayload(payload);
  }

  validateCreateProduct(payload: unknown): CreateProductRequest {
    return validateCreateProductPayload(payload);
  }

  validateUpdateProduct(payload: unknown): UpdateProductRequest {
    return validateUpdateProductPayload(payload);
  }

  validateCreate(payload: unknown): CreateProductRequest {
    return validateCreateProductPayload(payload);
  }

  validateUpdate(payload: unknown): UpdateProductRequest {
    return validateUpdateProductPayload(payload);
  }
}

export function createProductPayloadValidator(): ProductPayloadValidator {
  return new ProductPayloadValidator();
}