// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Router as createExpressRouter } from 'express';
import type { Router } from 'express';

import { ValidationError } from '../../../domain/errors/validation.error';
import type {
  CreateProductRequest,
  UpdateProductRequest,
} from '../../../domain/models/product-input.model';
import type { Product } from '../../../domain/models/product.model';
import type { ProductCommandsPort } from '../../../domain/ports/product-commands.port';
import { asyncHandler } from '../../../shared/async-handler';
import type { ProductResponseMapper } from '../mappers/product-response.mapper';
import type { ProductPayloadValidator as ProductPayloadValidation } from '../validators/product-payload.validation';

/**
 * Colaboradores necesarios para montar las rutas de comandos.
 *
 * Los tres puertos son opcionales porque el router resuelve por duck typing
 * el colaborador efectivo; la firma con índice permite que la composición de
 * la aplicación entregue sus propias instancias sin acoplar nombres.
 */
export interface ProductCommandRouterDependencies {
  productCommands?: ProductCommandsPort;
  payloadValidation?: ProductPayloadValidation;
  responseMapper?: ProductResponseMapper;
  [collaborator: string]: unknown;
}

interface ProductCommandsDriver {
  create(input: CreateProductRequest): Promise<Product>;
  update(id: string, input: UpdateProductRequest): Promise<Product>;
  remove(id: string): Promise<void>;
}

interface ProductPayloadValidatorDriver {
  validateCreate(payload: unknown): CreateProductRequest;
  validateUpdate(payload: unknown): UpdateProductRequest;
}

type ProductResponseMapperDriver = (product: Product) => unknown;

type BoundMethod = (...args: unknown[]) => unknown;

const CREATE_COMMAND_METHODS = [
  'createProduct',
  'create',
  'registerProduct',
  'addProduct',
  'saveProduct',
];

const UPDATE_COMMAND_METHODS = [
  'updateProduct',
  'update',
  'replaceProduct',
  'editProduct',
];

const DELETE_COMMAND_METHODS = [
  'deleteProduct',
  'removeProduct',
  'delete',
  'remove',
];

const CREATE_VALIDATION_METHODS = [
  'validateCreateProduct',
  'validateCreate',
  'validateCreatePayload',
  'validateNewProduct',
  'parseCreateProduct',
  'parseCreate',
];

const UPDATE_VALIDATION_METHODS = [
  'validateUpdateProduct',
  'validateUpdate',
  'validateUpdatePayload',
  'parseUpdateProduct',
  'parseUpdate',
];

const RESPONSE_MAPPER_METHODS = [
  'toResponse',
  'toProductResponse',
  'toProduct',
  'toProductDto',
  'toDto',
  'mapProduct',
  'present',
  'serialize',
];

/**
 * Construye el router de comandos del catálogo.
 *
 * Los endpoints son deliberadamente delgados: extraen el cuerpo, delegan la
 * validación y el caso de uso, y serializan el resultado. Los errores no se
 * traducen aquí: viajan por next hacia el manejador centralizado, que delega
 * en el mapper de errores de la capa de aplicación.
 *
 * @param dependencies Colaboradores de la aplicación o el puerto de comandos.
 * @param payloadValidation Validador opcional cuando se inyecta por posición.
 * @param responseMapper Mapper opcional cuando se inyecta por posición.
 * @returns Router Express con POST, PUT y DELETE del catálogo.
 */
export function createProductCommandRouter(
  dependencies: ProductCommandRouterDependencies | ProductCommandsPort = {},
  payloadValidation?: ProductPayloadValidation,
  responseMapper?: ProductResponseMapper,
): Router {
  const router = createExpressRouter();
  const sources = resolveCollaboratorSources(dependencies, payloadValidation, responseMapper);
  const commands = resolveCommands(sources);
  const validator = resolveValidator(sources, commands?.source);
  const mapper =
    resolveResponseMapper(sources, commands?.source, validator?.source) ??
    ((product: Product) => product as unknown);

  router.post(
    '/products',
    asyncHandler(async (req, res) => {
      const input = validator
        ? validator.driver.validateCreate(req.body)
        : readProductPayload(req.body);
      const product = await requireCommands(commands?.driver).create(input);

      res
        .status(201)
        .location(`/products/${encodeURIComponent(String(product.id))}`)
        .json(mapper(product));
    }),
  );

  router.put(
    '/products/:id',
    asyncHandler(async (req, res) => {
      const input = validator
        ? validator.driver.validateUpdate(req.body)
        : readProductPayload(req.body);
      const product = await requireCommands(commands?.driver).update(req.params.id, input);

      res.status(200).json(mapper(product));
    }),
  );

  router.delete(
    '/products/:id',
    asyncHandler(async (req, res) => {
      await requireCommands(commands?.driver).remove(req.params.id);

      res.status(204).send();
    }),
  );

  return router;
}

/**
 * Normaliza las distintas formas de composición admitidas por el router.
 */
function resolveCollaboratorSources(
  dependencies: ProductCommandRouterDependencies | ProductCommandsPort,
  payloadValidation?: unknown,
  responseMapper?: unknown,
): unknown[] {
  const sources: unknown[] = [];

  if (isObjectLike(dependencies)) {
    if (toProductCommandsDriver(dependencies)) {
      sources.push(dependencies);
    } else {
      sources.push(...Object.values(dependencies));
    }
  }

  if (payloadValidation !== undefined) {
    sources.push(payloadValidation);
  }

  if (responseMapper !== undefined) {
    sources.push(responseMapper);
  }

  return sources;
}

function resolveCommands(
  sources: unknown[],
): { driver: ProductCommandsDriver; source: unknown } | undefined {
  for (const source of sources) {
    const driver = toProductCommandsDriver(source);
    if (driver) {
      return { driver, source };
    }
  }

  return undefined;
}

function resolveValidator(
  sources: unknown[],
  ...excluded: unknown[]
): { driver: ProductPayloadValidatorDriver; source: unknown } | undefined {
  for (const source of sources) {
    if (excluded.includes(source)) {
      continue;
    }

    const driver = toProductPayloadValidatorDriver(source);
    if (driver) {
      return { driver, source };
    }
  }

  return undefined;
}

function resolveResponseMapper(
  sources: unknown[],
  ...excluded: unknown[]
): ProductResponseMapperDriver | undefined {
  for (const source of sources) {
    if (excluded.includes(source)) {
      continue;
    }

    const mapper = toProductResponseMapperDriver(source);
    if (mapper) {
      return mapper;
    }
  }

  return undefined;
}

function toProductCommandsDriver(source: unknown): ProductCommandsDriver | undefined {
  const create = resolveMethod(source, CREATE_COMMAND_METHODS);
  const update = resolveMethod(source, UPDATE_COMMAND_METHODS);
  const remove = resolveMethod(source, DELETE_COMMAND_METHODS);

  if (!create || !update || !remove) {
    return undefined;
  }

  return {
    async create(input: CreateProductRequest): Promise<Product> {
      return (await create(input)) as Product;
    },
    async update(id: string, input: UpdateProductRequest): Promise<Product> {
      return (await update(id, input)) as Product;
    },
    async remove(id: string): Promise<void> {
      await remove(id);
    },
  };
}

function toProductPayloadValidatorDriver(
  source: unknown,
): ProductPayloadValidatorDriver | undefined {
  const validateCreate = resolveMethod(source, CREATE_VALIDATION_METHODS);
  const validateUpdate = resolveMethod(source, UPDATE_VALIDATION_METHODS);

  if (validateCreate && validateUpdate) {
    return {
      validateCreate: (payload) => validateCreate(payload) as CreateProductRequest,
      validateUpdate: (payload) => validateUpdate(payload) as UpdateProductRequest,
    };
  }

  const validate = resolveMethod(source, ['validate', 'validatePayload', 'parse']);
  if (validate) {
    return {
      validateCreate: (payload) => validate(payload) as CreateProductRequest,
      validateUpdate: (payload) => validate(payload) as UpdateProductRequest,
    };
  }

  return undefined;
}

function toProductResponseMapperDriver(
  source: unknown,
): ProductResponseMapperDriver | undefined {
  throw new Error('TODO(reto): toProductResponseMapperDriver');
}

/**
 * Extrae un método del colaborador sin exigir una clase concreta.
 * Se liga al objeto para conservar el `this` del adaptador.
 */
function resolveMethod(source: unknown, methodNames: string[]): BoundMethod | undefined {
  if (!isObjectLike(source)) {
    return undefined;
  }

  const container = source as Record<string, unknown>;

  for (const methodName of methodNames) {
    const candidate = container[methodName];
    if (typeof candidate === 'function') {
      return (candidate as BoundMethod).bind(source);
    }
  }

  return undefined;
}

function requireCommands(
  commands: ProductCommandsDriver | undefined,
): ProductCommandsDriver {
  if (!commands) {
    throw new Error(
      'El puerto de comandos de productos no está disponible en las dependencias del router.',
    );
  }

  return commands;
}

/**
 * Validación mínima de respaldo usada solo cuando la composición no entregó
 * el validador de payloads.
 */
function readProductPayload(payload: unknown): CreateProductRequest {
  if (!isObjectLike(payload)) {
    throw new ValidationError('El cuerpo de la solicitud debe ser un objeto JSON.');
  }

  const record = payload as Record<string, unknown>;

  return {
    name: readRequiredText(record.name, 'name'),
    price: readPrice(record.price),
    stock: readStock(record.stock),
    category: readRequiredText(record.category, 'category'),
  };
}

function readRequiredText(value: unknown, field: string): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw buildValidationError(field, `El campo ${field} es obligatorio y debe ser texto.`);
  }

  return value.trim();
}

function readPrice(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
    throw buildValidationError(
      'price',
      'El precio debe ser un número finito mayor o igual que cero.',
    );
  }

  return value;
}

function readStock(value: unknown): number {
  if (typeof value !== 'number' || !Number.isInteger(value) || value < 0) {
    throw buildValidationError(
      'stock',
      'El stock debe ser un número entero mayor o igual que cero.',
    );
  }

  return value;
}

function buildValidationError(field: string, message: string): ValidationError {
  return new ValidationError('La solicitud contiene datos inválidos.', [{ field, message }]);
}

function isObjectLike(value: unknown): value is object {
  return value !== null && (typeof value === 'object' || typeof value === 'function');
}

/**
 * Router de comandos de productos montado por la aplicación.
 * Se construye sin dependencias concretas; la composición real lo reemplaza.
 */
export const productCommandRouter: Router = createProductCommandRouter();

export const createProductCommandsRouter = createProductCommandRouter;

export default createProductCommandRouter;