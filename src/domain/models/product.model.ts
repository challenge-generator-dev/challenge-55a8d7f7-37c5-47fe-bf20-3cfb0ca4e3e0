/**
 * Entidad de dominio que representa un producto del catálogo.
 *
 * Esta interfaz es el contrato central del dominio: no conoce Express, ni DTOs
 * HTTP, ni detalles de persistencia. Cualquier adaptador (repositorio en
 * memoria, mappers de respuesta, clientes externos) trabaja sobre esta forma.
 */
export interface Product {
  /** Identificador único y estable del producto dentro del catálogo. */
  id: string;
  /** Nombre visible del producto; se compara sin distinguir mayúsculas. */
  name: string;
  /** Precio unitario; siempre finito y mayor o igual que cero. */
  price: number;
  /** Unidades disponibles; siempre un entero no negativo. */
  stock: number;
  /** Categoría de clasificación usada por los filtros del catálogo. */
  category: string;
}

/**
 * Atributos de un producto que pueden cambiar a lo largo de su ciclo de vida.
 * El identificador queda fuera porque es inmutable una vez creado el producto.
 */
export type ProductAttributes = Omit<Product, 'id'>;

/**
 * Type guard que verifica en tiempo de ejecución que un valor desconocido
 * cumple la forma de un Product. Útil en los bordes del dominio (lecturas de
 * almacenamiento, payloads externos) antes de tratar el valor como entidad.
 *
 * @param value Valor a inspeccionar.
 * @returns true si el valor tiene los cinco campos con los tipos esperados.
 */
export function isProduct(value: unknown): value is Product {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.id === 'string' &&
    typeof candidate.name === 'string' &&
    typeof candidate.price === 'number' &&
    typeof candidate.stock === 'number' &&
    typeof candidate.category === 'string'
  );
}