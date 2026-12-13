import { ProductRequestValidator } from '../application/validators/product-request.validator';
import {
  createCatalogRouter,
  type CatalogRouterDependencies,
} from '../infrastructure/http/routes/catalog.router';
import { ProductNotFoundError } from '../domain/errors/product-not-found.error';
import { ValidationError } from '../domain/errors/validation.error';
import type { FieldError } from '../domain/models/http-error-response.model';
import type { ProductListQuery } from '../domain/models/product-list-query.model';
import type { ProductPage } from '../domain/models/product-page.model';
import type { Product } from '../domain/models/product.model';

type CatalogRouter = ReturnType<typeof createCatalogRouter>;
type RouteHandler = (req: unknown, res: unknown, next: unknown) => unknown;

interface CatalogServiceDouble {
  listProducts: jest.Mock<Promise<ProductPage>, [ProductListQuery]>;
  getProductById: jest.Mock<Promise<Product>, [string]>;
}

interface RequestValidatorDouble {
  validateListQuery: jest.Mock<ProductListQuery, [unknown]>;
  validateProductId: jest.Mock<string, [unknown]>;
}

interface ResponseDouble {
  headersSent: boolean;
  status: jest.Mock;
  json: jest.Mock;
}

describe('ProductRequestValidator', () => {
  const validator = new ProductRequestValidator();

  it('normaliza la paginacion por defecto del catalogo', () => {
    const query = validator.validateListQuery({});

    expect(query.page).toBe(1);
    expect(query.pageSize).toBe(20);
  });

  it('acepta y normaliza filtros validos del catalogo', () => {
    const query = validator.validateListQuery({
      page: '2',
      pageSize: '50',
      search: '  zapatillas  ',
    });

    expect(query.page).toBe(2);
    expect(query.pageSize).toBe(50);
    expect(query.search).toBe('zapatillas');
  });

  it('rechaza una pagina menor que uno', () => {
    const error = captureValidationError(() => validator.validateListQuery({ page: '0' }));

    expect(error).toBeInstanceOf(ValidationError);
    expect(hasFieldDetail(error, 'page')).toBe(true);
  });

  it('rechaza un tamano de pagina fuera de rango', () => {
    const error = captureValidationError(() => validator.validateListQuery({ pageSize: '101' }));

    expect(error).toBeInstanceOf(ValidationError);
    expect(hasFieldDetail(error, 'pageSize')).toBe(true);
  });

  it('rechaza un identificador de producto vacio', () => {
    const error = captureValidationError(() => validator.validateProductId('   '));

    expect(error).toBeInstanceOf(ValidationError);
    expect(hasFieldDetailMatching(error, /id/i)).toBe(true);
  });
});

describe('createCatalogRouter', () => {
  const product: Product = {
    id: 'p-1',
    name: 'Teclado mecánico',
    price: 250000,
    stock: 8,
    category: 'perifericos',
  };

  const page: ProductPage = {
    items: [product],
    page: 2,
    pageSize: 10,
    totalItems: 25,
    totalPages: 3,
  };

  const normalizedQuery: ProductListQuery = {
    page: 2,
    pageSize: 10,
    search: 'teclado',
  };

  it('enruta el listado del catalogo con datos validados', async () => {
    const catalogService: CatalogServiceDouble = {
      listProducts: jest.fn<Promise<ProductPage>, [ProductListQuery]>().mockResolvedValue(page),
      getProductById: jest.fn<Promise<Product>, [string]>(),
    };
    const requestValidator: RequestValidatorDouble = {
      validateListQuery: jest.fn<ProductListQuery, [unknown]>().mockReturnValue(normalizedQuery),
      validateProductId: jest.fn<string, [unknown]>(),
    };
    const router = buildRouter(catalogService, requestValidator);
    const handler = getRouteHandler(router, 'get', '/products');
    const request = { query: { page: '2', search: 'teclado' }, params: {} };
    const response = createResponseDouble();
    const next = jest.fn();

    await invokeHandler(handler, request, response, next);

    expect(requestValidator.validateListQuery).toHaveBeenCalledWith(request.query);
    expect(catalogService.listProducts).toHaveBeenCalledWith(normalizedQuery);
    expect(response.status).toHaveBeenCalledWith(200);
    expect(response.json).toHaveBeenCalledWith(page);
    expect(next).not.toHaveBeenCalled();
  });

  it('enruta el detalle de un producto existente', async () => {
    const catalogService: CatalogServiceDouble = {
      listProducts: jest.fn<Promise<ProductPage>, [ProductListQuery]>(),
      getProductById: jest.fn<Promise<Product>, [string]>().mockResolvedValue(product),
    };
    const requestValidator: RequestValidatorDouble = {
      validateListQuery: jest.fn<ProductListQuery, [unknown]>(),
      validateProductId: jest.fn<string, [unknown]>().mockReturnValue('p-1'),
    };
    const router = buildRouter(catalogService, requestValidator);
    const handler = getRouteHandler(router, 'get', '/products/:id');
    const request = { query: {}, params: { id: '  p-1  ' } };
    const response = createResponseDouble();
    const next = jest.fn();

    await invokeHandler(handler, request, response, next);

    expect(requestValidator.validateProductId).toHaveBeenCalledWith('  p-1  ');
    expect(catalogService.getProductById).toHaveBeenCalledWith('p-1');
    expect(response.status).toHaveBeenCalledWith(200);
    expect(response.json).toHaveBeenCalledWith(product);
    expect(next).not.toHaveBeenCalled();
  });

  it('detiene una consulta invalida antes de invocar el catalogo', async () => {
    const validationError = new ValidationError('La consulta del catálogo es inválida.', [
      { field: 'page', message: 'La página debe ser un entero mayor o igual que 1.' },
    ]);
    const catalogService: CatalogServiceDouble = {
      listProducts: jest.fn<Promise<ProductPage>, [ProductListQuery]>(),
      getProductById: jest.fn<Promise<Product>, [string]>(),
    };
    const requestValidator: RequestValidatorDouble = {
      validateListQuery: jest.fn<ProductListQuery, [unknown]>().mockImplementation(() => {
        throw validationError;
      }),
      validateProductId: jest.fn<string, [unknown]>(),
    };
    const router = buildRouter(catalogService, requestValidator);
    const handler = getRouteHandler(router, 'get', '/products');
    const response = createResponseDouble();
    const next = jest.fn();

    await invokeHandler(handler, { query: { page: '0' }, params: {} }, response, next);

    expect(next).toHaveBeenCalledTimes(1);
    expect(next.mock.calls[0][0]).toBe(validationError);
    expect(catalogService.listProducts).not.toHaveBeenCalled();
    expect(catalogService.getProductById).not.toHaveBeenCalled();
    expect(response.status).not.toHaveBeenCalled();
    expect(response.json).not.toHaveBeenCalled();
  });

  it('delega el producto inexistente al manejo de errores', async () => {
    const notFoundError = Object.create(
      ProductNotFoundError.prototype,
    ) as ProductNotFoundError;
    notFoundError.message = 'Detalle interno del producto p-404.';

    const catalogService: CatalogServiceDouble = {
      listProducts: jest.fn<Promise<ProductPage>, [ProductListQuery]>(),
      getProductById: jest
        .fn<Promise<Product>, [string]>()
        .mockRejectedValue(notFoundError),
    };
    const requestValidator: RequestValidatorDouble = {
      validateListQuery: jest.fn<ProductListQuery, [unknown]>(),
      validateProductId: jest.fn<string, [unknown]>().mockReturnValue('p-404'),
    };
    const router = buildRouter(catalogService, requestValidator);
    const handler = getRouteHandler(router, 'get', '/products/:id');
    const response = createResponseDouble();
    const next = jest.fn();

    await invokeHandler(handler, { query: {}, params: { id: 'p-404' } }, response, next);

    expect(next).toHaveBeenCalledTimes(1);
    expect(next.mock.calls[0][0]).toBe(notFoundError);
    expect(response.status).not.toHaveBeenCalled();
    expect(response.json).not.toHaveBeenCalled();
  });
});

function buildRouter(
  catalogService: CatalogServiceDouble,
  requestValidator: RequestValidatorDouble,
): CatalogRouter {
  const dependencies: CatalogRouterDependencies = {
    catalogService: catalogService as unknown as CatalogRouterDependencies['catalogService'],
    requestValidator:
      requestValidator as unknown as CatalogRouterDependencies['requestValidator'],
  };

  return createCatalogRouter(dependencies);
}

function getRouteHandler(router: CatalogRouter, method: 'get', path: string): RouteHandler {
  const stack = (router as unknown as { stack: Array<Record<string, any>> }).stack;
  const routeLayer = stack.find(
    (layer) => layer.route?.path === path && layer.route?.methods?.[method] === true,
  );

  if (!routeLayer) {
    throw new Error(`No se encontró la ruta ${method.toUpperCase()} ${path}.`);
  }

  const handlerLayer = (routeLayer.route.stack as Array<Record<string, any>>).find(
    (layer) => layer.method === method,
  );

  if (!handlerLayer) {
    throw new Error(`La ruta ${method.toUpperCase()} ${path} no tiene handler.`);
  }

  return handlerLayer.handle as RouteHandler;
}

function createResponseDouble(): ResponseDouble {
  const response: ResponseDouble = {
    headersSent: false,
    status: jest.fn(),
    json: jest.fn(),
  };
  response.status.mockReturnValue(response);
  response.json.mockReturnValue(response);
  return response;
}

async function invokeHandler(
  handler: RouteHandler,
  request: Record<string, unknown>,
  response: ResponseDouble,
  next: jest.Mock,
): Promise<void> {
  await Promise.resolve(handler(request, response, next));
  await new Promise<void>((resolve) => setImmediate(resolve));
}

function captureValidationError(action: () => unknown): ValidationError {
  let captured: unknown;

  try {
    action();
  } catch (error) {
    captured = error;
  }

  if (!(captured instanceof ValidationError)) {
    throw new Error(`Se esperaba un ValidationError y se recibió: ${String(captured)}`);
  }

  return captured;
}

function fieldErrorsOf(error: ValidationError): FieldError[] {
  const fromMethod = typeof error.toFieldErrors === 'function' ? error.toFieldErrors() : [];
  return fromMethod.length > 0 ? fromMethod : error.details ?? [];
}

function hasFieldDetail(error: ValidationError, field: string): boolean {
  return fieldErrorsOf(error).some((detail) => detail.field === field);
}

function hasFieldDetailMatching(error: ValidationError, pattern: RegExp): boolean {
  return fieldErrorsOf(error).some((detail) => pattern.test(detail.field));
}