/**
 * Datos de entrada para registrar un producto nuevo en el catálogo.
 *
 * Es un contrato de dominio, no un DTO HTTP: los adaptadores de entrada son
 * responsables de transformar y validar el payload antes de llegar aquí.
 */
export interface CreateProductRequest {
  /** Nombre visible; no puede repetirse dentro del catálogo. */
  name: string;
  /** Precio unitario; debe ser finito y mayor o igual que cero. */
  price: number;
  /** Unidades iniciales; debe ser un entero no negativo. */
  stock: number;
  /** Categoría de clasificación del producto. */
  category: string;
}

/**
 * Datos de entrada para reemplazar los atributos modificables de un producto
 * existente. El identificador viaja por separado y no forma parte del cuerpo.
 */
export interface UpdateProductRequest {
  /** Nombre visible; no puede colisionar con otro producto del catálogo. */
  name: string;
  /** Precio unitario; debe ser finito y mayor o igual que cero. */
  price: number;
  /** Unidades disponibles; debe ser un entero no negativo. */
  stock: number;
  /** Categoría de clasificación del producto. */
  category: string;
}

/**
 * Forma normalizada de los atributos de un producto, compartida por los
 * flujos de creación y actualización una vez superada la validación.
 */
export type ProductDraft = ProductAttributesSource;

interface ProductAttributesSource {
  name: string;
  price: number;
  stock: number;
  category: string;
}

/**
 * Normaliza un nombre para su presentación: recorta espacios de los extremos
 * y colapsa los espacios internos repetidos. No cambia mayúsculas porque el
 * nombre visible debe conservar la escritura elegida por el usuario.
 *
 * @param name Nombre crudo recibido desde el adaptador de entrada.
 * @returns El nombre listo para persistir y mostrar.
 */
export function normalizeProductName(name: string): string {
  return name.trim().replace(/\s+/g, ' ');
}

/**
 * Compara dos nombres aplicando la regla de unicidad del catálogo: se ignoran
 * espacios sobrantes y diferencias de mayúsculas y minúsculas.
 *
 * @param firstName Primer nombre a comparar.
 * @param secondName Segundo nombre a comparar.
 * @returns true si ambos nombres representan el mismo producto a efectos de
 * unicidad.
 */
export function areProductNamesEqual(firstName: string, secondName: string): boolean {
  return normalizeProductName(firstName).toLowerCase() === normalizeProductName(secondName).toLowerCase();
}

/**
 * Proyecta una solicitud de creación o actualización a la forma normalizada
 * que consumen los servicios de aplicación.
 *
 * @param input Solicitud validada proveniente del adaptador de entrada.
 * @returns Los atributos del producto con nombre y categoría normalizados.
 */
export function toProductDraft(input: CreateProductRequest | UpdateProductRequest): ProductDraft {
  return {
    name: normalizeProductName(input.name),
    price: input.price,
    stock: input.stock,
    category: input.category.trim(),
  };
}