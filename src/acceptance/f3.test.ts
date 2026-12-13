import type { Request, Response } from 'express';
import { ApiErrorMapper } from '../application/mappers/api-error.mapper';
import { expressErrorHandler } from '../infrastructure/http/middlewares/express-error-handler';
import { ProductNotFoundError } from '../domain/errors/product-not-found.error';
import { ValidationError } from '../domain/errors/validation.error';
import type {
  FieldError,
  HttpErrorResponse,
} from '../domain/models/http-error-response.model';

interface ResponseDouble {
  headersSent: boolean;
  status: jest.Mock;
  json: jest.Mock;
}

describe('ApiErrorMapper', () => {
  const mapper = new ApiErrorMapper();

  it('mapea una validacion fallida a error publico', () => {
    const details: FieldError[] = [
      { field: 'name', message: 'El nombre es obligatorio.' },
      { field: 'price', message: 'El precio no puede ser negativo.' },
    ];
    const error = new ValidationError('La solicitud contiene datos inválidos.', details);

    const response = mapper.map(error);

    expect(response.status).toBe(400);
    expect(response.code).toBe('VALIDATION_ERROR');
    expect(response.details).toEqual(details);
    expect(response.message).toBe('La solicitud contiene datos inválidos.');
  });

  it('mapea un producto inexistente a no encontrado', () => {
    const first = buildProductNotFoundError('Mensaje interno del producto p-1.');
    const second = buildProductNotFoundError('Mensaje interno del producto p-2.');

    const firstResponse = mapper.map(first);
    const secondResponse = mapper.map(second);

    expect(firstResponse.status).toBe(404);
    expect(firstResponse.code).toBe('PRODUCT_NOT_FOUND');
    expect(typeof firstResponse.message).toBe('string');
    expect(firstResponse.message.length).toBeGreaterThan(0);
    expect(firstResponse.message).toBe(secondResponse.message);
    expect(firstResponse.message).not.toContain('p-1');
  });

  it('oculta los detalles de un fallo desconocido', () => {
    const internalError = new Error('mensaje interno sensible con credenciales');
    internalError.stack = 'STACK_INTERNO_QUE_NO_DEBE_SALIR';

    const response = mapper.map(internalError);

    expect(response.status).toBe(500);
    expect(response.code).toBe('INTERNAL_ERROR');
    expect(response.message).not.toBe(internalError.message);

    const serialized = JSON.stringify(response);
    expect(serialized).not.toContain('mensaje interno sensible');
    expect(serialized).not.toContain('STACK_INTERNO_QUE_NO_DEBE_SALIR');
  });
});

describe('expressErrorHandler', () => {
  it('escribe la respuesta de error mapeada', () => {
    const body: HttpErrorResponse = {
      status: 400,
      code: 'VALIDATION_ERROR',
      message: 'La solicitud contiene datos inválidos.',
      details: [{ field: 'price', message: 'El precio no puede ser negativo.' }],
    };
    const errorMapper = {
      map: jest.fn<HttpErrorResponse, [unknown]>().mockReturnValue(body),
    };
    const handler = expressErrorHandler({ errorMapper });
    const error = new Error('entrada inválida');
    const response = createResponseDouble();
    const next = jest.fn();

    handler(error, {} as Request, response as unknown as Response, next);

    expect(errorMapper.map).toHaveBeenCalledWith(error);
    expect(response.status).toHaveBeenCalledWith(400);
    expect(response.json).toHaveBeenCalledWith(body);
    expect(next).not.toHaveBeenCalled();
  });

  it('mantiene un contrato unico para errores no controlados', () => {
    const sanitized: HttpErrorResponse = {
      status: 500,
      code: 'INTERNAL_ERROR',
      message: 'Ocurrió un error interno inesperado.',
    };
    const errorMapper = {
      map: jest.fn<HttpErrorResponse, [unknown]>().mockReturnValue(sanitized),
    };
    const handler = expressErrorHandler({ errorMapper });
    const internalError = new Error('password=secreta; detalle interno de base de datos');
    const response = createResponseDouble();
    const next = jest.fn();

    handler(internalError, {} as Request, response as unknown as Response, next);

    expect(response.status).toHaveBeenCalledWith(500);
    expect(response.json).toHaveBeenCalledTimes(1);
    expect(response.json).toHaveBeenCalledWith(sanitized);

    const serialized = JSON.stringify(response.json.mock.calls[0][0]);
    expect(serialized).not.toContain('password=secreta');
    expect(serialized).not.toContain('detalle interno');
    expect(next).not.toHaveBeenCalled();
  });

  it('delega cuando la respuesta ya comenzo', () => {
    const errorMapper = {
      map: jest.fn<HttpErrorResponse, [unknown]>(),
    };
    const handler = expressErrorHandler({ errorMapper });
    const originalError = new Error('fallo después de enviar los headers');
    const response = createResponseDouble(true);
    const next = jest.fn();

    handler(originalError, {} as Request, response as unknown as Response, next);

    expect(next).toHaveBeenCalledTimes(1);
    expect(next.mock.calls[0][0]).toBe(originalError);
    expect(response.status).not.toHaveBeenCalled();
    expect(response.json).not.toHaveBeenCalled();
    expect(errorMapper.map).not.toHaveBeenCalled();
  });
});

function buildProductNotFoundError(message: string): ProductNotFoundError {
  const error = Object.create(ProductNotFoundError.prototype) as ProductNotFoundError;
  error.message = message;
  return error;
}

function createResponseDouble(headersSent = false): ResponseDouble {
  const response: ResponseDouble = {
    headersSent,
    status: jest.fn(),
    json: jest.fn(),
  };
  response.status.mockReturnValue(response);
  response.json.mockReturnValue(response);
  return response;
}