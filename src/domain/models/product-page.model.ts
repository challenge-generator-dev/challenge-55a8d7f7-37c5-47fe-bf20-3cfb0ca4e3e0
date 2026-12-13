import { Product } from './product.model';

/**
 * Página de resultados del catálogo.
 *
 * Además de los elementos visibles expone los metadatos que el cliente
 * necesita para navegar: página actual, tamaño de página, total de elementos
 * que cumplen el filtro y total de páginas calculado a partir de ambos.
 */
export interface ProductPage {
  /** Productos que pertenecen a la página solicitada. */
  items: Product[];
  /** Número de página devuelto, empezando en 1. */
  page: number;
  /** Cantidad máxima de elementos por página aplicada en la consulta. */
  pageSize: number;
  /** Cantidad total de productos que cumplen el filtro, sin paginar. */
  totalItems: number;
  /** Cantidad total de páginas disponibles para el filtro aplicado. */
  totalPages: number;
}

/**
 * Construye una página consistente a partir de sus partes.
 *
 * Centraliza el cálculo de totalPages para que ningún adaptador tenga que
 * repetirlo (ni equivocarse con la división entera). Si el tamaño de página
 * recibido no es usable se fuerza a 1, garantizando una respuesta coherente.
 *
 * @param items Elementos de la página ya recortados por el repositorio.
 * @param page Página efectivamente devuelta.
 * @param pageSize Tamaño de página efectivamente aplicado.
 * @param totalItems Total de elementos que cumplen el filtro.
 * @returns La página lista para serializar en la respuesta HTTP.
 */
export function buildProductPage(
  items: Product[],
  page: number,
  pageSize: number,
  totalItems: number,
): ProductPage {
  const safePageSize = Number.isFinite(pageSize) && pageSize >= 1 ? Math.trunc(pageSize) : 1;
  const safeTotalItems = Number.isFinite(totalItems) && totalItems >= 0 ? Math.trunc(totalItems) : 0;
  const totalPages = safeTotalItems === 0 ? 0 : Math.ceil(safeTotalItems / safePageSize);

  return {
    items,
    page,
    pageSize: safePageSize,
    totalItems: safeTotalItems,
    totalPages,
  };
}

/**
 * Atajo para representar una página sin resultados conservando la paginación
 * solicitada. Evita que los llamadores construyan el objeto a mano.
 *
 * @param page Página solicitada.
 * @param pageSize Tamaño de página aplicado.
 * @returns Una página vacía con totales en cero.
 */
export function emptyProductPage(page: number, pageSize: number): ProductPage {
  return buildProductPage([], page, pageSize, 0);
}