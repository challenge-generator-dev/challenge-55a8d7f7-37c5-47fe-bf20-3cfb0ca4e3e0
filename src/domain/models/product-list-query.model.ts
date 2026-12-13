/**
 * Filtros y parámetros de paginación aceptados al listar productos.
 *
 * Todos los campos son opcionales porque el cliente puede omitirlos; la
 * normalización (valores por defecto y límites) se resuelve en el dominio
 * mediante normalizeProductListQuery para que todos los adaptadores apliquen
 * exactamente las mismas reglas.
 */
export interface ProductListQuery {
  /** Número de página solicitado, empezando en 1. */
  page?: number;
  /** Cantidad de elementos por página solicitada por el cliente. */
  pageSize?: number;
  /** Categoría exacta por la que filtrar, sin distinguir mayúsculas. */
  category?: string;
  /** Texto libre a buscar dentro del nombre del producto. */
  search?: string;
}

/**
 * Consulta de listado ya normalizada: la paginación deja de ser opcional y los
 * filtros de texto quedan recortados o ausentes, nunca como cadena vacía.
 */
export interface NormalizedProductListQuery {
  page: number;
  pageSize: number;
  category?: string;
  search?: string;
}

/** Página inicial cuando el cliente no indica otra. */
export const DEFAULT_PAGE = 1;

/** Tamaño de página por defecto del catálogo. */
export const DEFAULT_PAGE_SIZE = 10;

/** Tope superior permitido para el tamaño de página. */
export const MAX_PAGE_SIZE = 50;

/**
 * Convierte una consulta cruda en una consulta segura para el dominio.
 *
 * Reglas aplicadas:
 * - page inválida o menor que 1 cae al valor por defecto.
 * - pageSize inválida o menor que 1 cae al valor por defecto; se recorta al
 *   máximo permitido para evitar lecturas excesivas.
 * - category y search se recortan; si quedan vacíos se omiten del resultado.
 *
 * @param query Consulta recibida desde cualquier adaptador de entrada.
 * @returns La consulta normalizada lista para ejecutar contra el repositorio.
 */
export function normalizeProductListQuery(
  query: ProductListQuery = {},
): NormalizedProductListQuery {
  const requestedPage = Number(query.page);
  const requestedPageSize = Number(query.pageSize);

  const page =
    Number.isFinite(requestedPage) && requestedPage >= 1
      ? Math.trunc(requestedPage)
      : DEFAULT_PAGE;

  const pageSize =
    Number.isFinite(requestedPageSize) && requestedPageSize >= 1
      ? Math.min(Math.trunc(requestedPageSize), MAX_PAGE_SIZE)
      : DEFAULT_PAGE_SIZE;

  const normalized: NormalizedProductListQuery = { page, pageSize };

  const category = query.category?.trim();
  if (category) {
    normalized.category = category;
  }

  const search = query.search?.trim();
  if (search) {
    normalized.search = search;
  }

  return normalized;
}