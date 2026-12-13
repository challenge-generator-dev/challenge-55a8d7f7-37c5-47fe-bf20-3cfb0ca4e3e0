# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `src/application/services/product-catalog.service.ts` — La pieza p1 (Modelar casos de uso de consulta y aislar el acceso al catálogo detrás de un puerto., fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/application/validators/product-request.validator.ts` — La pieza p2 (Validar y normalizar entradas no confiables antes de alcanzar los casos de uso., fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/http/routes/catalog.router.ts` — La pieza p3 (Construir endpoints Express delgados que validan, delegan y propagan errores., fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/application/mappers/api-error.mapper.ts` — La pieza p4 (Centralizar la traducción segura de fallos a un contrato público de errores., fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/http/middlewares/express-error-handler.ts` — La pieza p5 (Integrar el contrato de errores como middleware terminal de Express., fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/http/routes/product-command.router.ts` — absorbida: fuga de la pieza p4

## Como saber que terminaste

```bash
npm install --no-audit --no-fund && npm run build
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2

### Brecha de conocimiento
Construir endpoints REST con validacion y manejo de errores (corrida e2e matriz-6)

### Misión / candidato
Exponer el catalogo de productos

### Reto
- Tema: Construccion de APIs REST con Express
- Seniority: advanced-l2
- Tipo: practical
- Título: Exposición del catálogo de productos
- Tiempo estimado: 8 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Definición de endpoints — objetivo: Definir los endpoints necesarios para exponer el catálogo de productos. — entregable (NO resolver): Contrato REST del catálogo documentado y respaldado por un caso de uso ejecutable de consulta de productos.
- Fase 2: Implementación de validaciones — objetivo: Implementar las validaciones definidas en la fase anterior. — entregable (NO resolver): Código que implementa las validaciones definidas.
- Fase 3: Manejo centralizado de errores — objetivo: Implementar un manejo centralizado de errores para los endpoints. — entregable (NO resolver): Código que implementa el manejo centralizado de errores.

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: package.json ===
{
  "name": "reto-express",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "test": "jest"
  },
  "dependencies": {
    "@types/supertest": "7.2.1",
    "express": "4.22.3",
    "tsx": "4.23.16"
  },
  "devDependencies": {
    "@types/express": "4.17.25",
    "@types/node": "22.20.5",
    "typescript": "5.7.3",
    "jest": "29.7.0",
    "ts-jest": "29.2.5",
    "@types/jest": "29.5.14"
  },
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "node"
  }
}

// === ARCHIVO: tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "outDir": "dist",
    "strict": true,
    "strictPropertyInitialization": false,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "types": [
      "node",
      "jest"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "test",
    "src/**/*.test.ts",
    "src/**/*.spec.ts"
  ]
}

// === ARCHIVO: src/domain/models/product.model.ts ===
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

// === ARCHIVO: src/domain/models/product-list-query.model.ts ===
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

// === ARCHIVO: src/domain/models/product-page.model.ts ===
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

// === ARCHIVO: src/domain/models/product-input.model.ts ===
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

// === ARCHIVO: src/domain/models/http-error-response.model.ts ===
/**
 * Detalle puntual de un error asociado a un campo de la solicitud.
 *
 * Se usa en las respuestas de validación para que el cliente pueda señalar
 * exactamente qué dato corregir sin interpretar mensajes genéricos.
 */
export interface FieldError {
  /** Nombre del campo que originó el problema, en el vocabulario del cliente. */
  field: string;
  /** Explicación legible del motivo del rechazo para ese campo. */
  message: string;
}

/**
 * Cuerpo uniforme de todas las respuestas de error de la API.
 *
 * Ningún adaptador debe inventar otra forma: el manejador centralizado de
 * errores construye siempre esta estructura para que los consumidores tengan
 * un único contrato de fallo que procesar.
 */
export interface HttpErrorResponse {
  /** Código de estado HTTP asociado al error. */
  status: number;
  /** Código estable y legible por máquina que identifica el tipo de error. */
  code: string;
  /** Mensaje seguro para el cliente; nunca expone stack ni detalles internos. */
  message: string;
  /** Detalle por campo, presente solo cuando aporta información accionable. */
  details?: FieldError[];
}

/**
 * Fábrica de detalles de campo. Mantiene el orden y evita objetos parciales
 * cuando el mensaje viene vacío desde una regla de validación.
 *
 * @param field Campo que falló la validación.
 * @param message Motivo del fallo.
 * @returns El detalle listo para incluir en la respuesta.
 */
export function createFieldError(field: string, message: string): FieldError {
  return { field: field.trim(), message: message.trim() };
}

/**
 * Construye el cuerpo de error respetando el contrato público.
 *
 * La propiedad details solo se agrega cuando hay al menos un elemento, de
 * modo que las respuestas sin desglose no arrastren arreglos vacíos.
 *
 * @param status Código de estado HTTP.
 * @param code Código estable del error.
 * @param message Mensaje seguro para el cliente.
 * @param details Detalle opcional por campo.
 * @returns El cuerpo de error listo para serializar.
 */
export function buildHttpErrorResponse(
  status: number,
  code: string,
  message: string,
  details: FieldError[] = [],
): HttpErrorResponse {
  const response: HttpErrorResponse = { status, code, message };

  if (details.length > 0) {
    response.details = details.map((detail) => createFieldError(detail.field, detail.message));
  }

  return response;
}

// === ARCHIVO: src/domain/errors/validation.error.ts ===
import { FieldError } from '../models/http-error-response.model';

/**
 * Código estable con el que el manejador centralizado identifica los rechazos
 * de validación. Forma parte del contrato público de errores de la API.
 */
export const VALIDATION_ERROR_CODE = 'VALIDATION_ERROR';

/**
 * Error de dominio que representa una solicitud con datos inválidos.
 *
 * Transporta el detalle por campo para que el adaptador HTTP pueda responder
 * 400 con un cuerpo uniforme sin conocer las reglas que fallaron. Vive en el
 * dominio: no importa Express ni decide cómo se serializa la respuesta.
 */
export class ValidationError extends Error {
  /** Código de estado HTTP asociado a este error. */
  readonly status = 400;

  /** Alias de status para adaptadores que nombran así el código HTTP. */
  readonly statusCode = 400;

  /** Código estable y legible por máquina del error. */
  readonly code = VALIDATION_ERROR_CODE;

  /** Detalle por campo; vacío cuando el error no se puede atribuir a campos. */
  readonly details: FieldError[];

  /**
   * Crea el error a partir de un mensaje y, opcionalmente, del detalle por
   * campo. También admite recibir primero el detalle para facilitar su uso
   * desde validadores que acumulan errores antes de lanzar.
   *
   * @param message Mensaje seguro que verá el cliente.
   * @param details Detalle por campo que explica el rechazo.
   */
  constructor(message: string, details?: FieldError[]);
  constructor(details: FieldError[], message?: string);
  constructor(
    messageOrDetails: string | FieldError[] = 'La solicitud contiene datos inválidos.',
    detailsOrMessage: FieldError[] | string = [],
  ) {
    const resolvedMessage =
      typeof messageOrDetails === 'string'
        ? messageOrDetails
        : typeof detailsOrMessage === 'string' && detailsOrMessage.trim().length > 0
          ? detailsOrMessage
          : 'La solicitud contiene datos inválidos.';

    super(resolvedMessage);

    this.name = 'ValidationError';
    this.details = Array.isArray(messageOrDetails)
      ? [...messageOrDetails]
      : Array.isArray(detailsOrMessage)
        ? [...detailsOrMessage]
        : [];

    Object.setPrototypeOf(this, new.target.prototype);
  }

  /**
   * Indica si el error lleva desglose por campo para incluir en la respuesta.
   *
   * @returns true cuando existe al menos un detalle.
   */
  hasDetails(): boolean {
    return this.details.length > 0;
  }

  /**
   * Devuelve una copia del detalle para que el adaptador HTTP no pueda mutar
   * el estado interno del error al construir la respuesta.
   *
   * @returns Copia defensiva de los errores por campo.
   */
  toFieldErrors(): FieldError[] {
    return this.details.map((detail) => ({ field: detail.field, message: detail.message }));
  }
}

/**
 * Type guard para distinguir este error de dominio de fallos desconocidos en
 * el manejador centralizado, sin depender de instanceof sobre clases
 * reempaquetadas por el transpilador.
 *
 * @param error Valor capturado en un bloque catch.
 * @returns true si el valor es un ValidationError.
 */
export function isValidationError(error: unknown): error is ValidationError {
  return error instanceof ValidationError;
}

// === ARCHIVO: src/application/services/product-catalog.service.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ProductNotFoundError } from '../../domain/errors/product-not-found.error';
import { ProductListQuery } from '../../domain/models/product-list-query.model';
import { ProductPage } from '../../domain/models/product-page.model';
import { Product } from '../../domain/models/product.model';
import { CatalogServicePort } from '../../domain/ports/catalog-service.port';
import { ProductRepositoryPort } from '../../domain/ports/product-repository.port';

/**
 * Vista de lectura del repositorio que necesita este caso de uso.
 *
 * Mantener el contrato estrecho evita que el servicio de aplicación dependa
 * de las operaciones de escritura ni de los detalles del adaptador concreto.
 */
interface ProductCatalogRepositoryReader {
  findAll(query: ProductListQuery): Promise<ProductPage>;
  findById(id: string): Promise<Product | null | undefined>;
}

/**
 * Implementa los casos de uso de consulta del catálogo de productos.
 *
 * La clase no conoce Express ni el mecanismo de persistencia: recibe el
 * puerto del repositorio por constructor y devuelve siempre modelos del
 * dominio. Las decisiones sobre formato HTTP y traducción de errores quedan
 * fuera de esta capa.
 */
export class ProductCatalogService implements CatalogServicePort {
  private readonly productRepository: ProductCatalogRepositoryReader;

  constructor(productRepository: ProductRepositoryPort) {
    this.productRepository = productRepository as unknown as ProductCatalogRepositoryReader;
  }

  /**
   * Ejecuta el listado paginado con la consulta ya validada por el adaptador
   * de entrada y conserva la página construida por el repositorio.
   */
  async listProducts(query: ProductListQuery): Promise<ProductPage> {
    throw new Error('TODO(reto): listProducts');
  }

  /**
   * Recupera un producto por su identificador.
   *
   * La ausencia se expresa con el error de dominio correspondiente para que
   * el manejador HTTP pueda traducirla a una respuesta 404 uniforme.
   */
  async getProductById(id: string): Promise<Product> {
    throw new Error('TODO(reto): getProductById');
  }
}

// === ARCHIVO: src/application/validators/product-request.validator.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ValidationError } from '../../domain/errors/validation.error';
import { FieldError } from '../../domain/models/http-error-response.model';
import { ProductListQuery } from '../../domain/models/product-list-query.model';

const DEFAULT_PAGE = 1;
const DEFAULT_PAGE_SIZE = 20;
const MAX_PAGE_SIZE = 50;

/**
 * Valida y normaliza las entradas no confiables del catálogo antes de que
 * alcancen los casos de uso.
 *
 * Los valores de una query string llegan como texto, por lo que la paginación
 * se interpreta de forma explícita. Los filtros se recortan y los errores se
 * acumulan por campo para devolver una única ValidationError accionable.
 */
export class ProductRequestValidator {
  /**
   * Convierte los parámetros crudos de listado en una consulta segura.
   *
   * page comienza en 1 y pageSize usa 20 por defecto. El tamaño máximo es 50.
   * category y search se omiten cuando quedan vacíos tras recortarlos.
   */
  validateListQuery(raw: unknown): ProductListQuery {
    throw new Error('TODO(reto): validateListQuery');
  }

  /**
   * Valida un identificador recibido por path y elimina espacios exteriores.
   */
  validateProductId(raw: unknown): string {
    throw new Error('TODO(reto): validateProductId');
  }

  private toQueryRecord(raw: unknown): Record<string, unknown> {
    throw new Error('TODO(reto): toQueryRecord');
  }

  private parseIntegerField(
    value: unknown,
    field: string,
    fallback: number,
    minimum: number,
    maximum: number | undefined,
    details: FieldError[],
  ): number {
    throw new Error('TODO(reto): parseIntegerField');
  }

  private toInteger(value: unknown): number | null {
    throw new Error('TODO(reto): toInteger');
  }

  private parseOptionalText(
    value: unknown,
    field: string,
    details: FieldError[],
  ): string | undefined {
    throw new Error('TODO(reto): parseOptionalText');
  }
}

// === ARCHIVO: src/infrastructure/http/routes/catalog.router.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Router } from 'express';
import { ProductListQuery } from '../../../domain/models/product-list-query.model';
import { CatalogServicePort } from '../../../domain/ports/catalog-service.port';
import { asyncHandler } from '../../../shared/async-handler';

/**
 * Contrato mínimo que el router necesita del validador de entradas.
 */
export interface CatalogRequestValidatorPort {
  validateListQuery(raw: unknown): ProductListQuery;
  validateProductId(raw: unknown): string;
}

/**
 * Dependencias de los adaptadores HTTP de consulta.
 */
export interface CatalogRouterDependencies {
  catalogService: CatalogServicePort;
  requestValidator: CatalogRequestValidatorPort;
}

/**
 * Construye las rutas de consulta del catálogo.
 *
 * Los handlers sólo extraen entradas, validan, delegan en el caso de uso y
 * serializan la respuesta exitosa. Cualquier rechazo se entrega a next para
 * que el middleware centralizado construya el error HTTP.
 */
export function createCatalogRouter(deps: CatalogRouterDependencies): Router {
  const router = Router();

  router.get(
    '/products',
    asyncHandler(async (req, res) => {
      throw new Error('TODO(reto): get');
    }),
  );

  router.get(
    '/products/:id',
    asyncHandler(async (req, res) => {
      throw new Error('TODO(reto): get');
    }),
  );

  return router;
}

/**
 * Router de consulta del catálogo montado por la aplicación.
 * Se construye sin dependencias concretas; la composición real lo reemplaza.
 */
export const catalogRouter: Router = Router();

// === ARCHIVO: src/application/mappers/api-error.mapper.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { DuplicateProductNameError } from '../../domain/errors/duplicate-product-name.error';
import { ProductNotFoundError } from '../../domain/errors/product-not-found.error';
import { ValidationError } from '../../domain/errors/validation.error';
import {
  buildHttpErrorResponse,
  type HttpErrorResponse,
} from '../../domain/models/http-error-response.model';
import type { ErrorMapperPort } from '../../domain/ports/error-mapper.port';

const VALIDATION_ERROR_MESSAGE = 'La solicitud contiene datos inválidos.';
const PRODUCT_NOT_FOUND_MESSAGE = 'El producto solicitado no existe en el catálogo.';
const DUPLICATE_PRODUCT_NAME_MESSAGE =
  'Ya existe un producto con el mismo nombre en el catálogo.';
const INTERNAL_ERROR_MESSAGE = 'Ocurrió un error interno inesperado.';

/**
 * Traduce los errores del dominio al contrato público de la API.
 *
 * Los errores conocidos conservan un estado, un código y un mensaje estable;
 * cualquier fallo desconocido se reduce a una respuesta genérica para no
 * filtrar mensajes internos ni stack traces al cliente.
 */
export class ApiErrorMapper implements ErrorMapperPort {
  map(error: unknown): HttpErrorResponse {
    throw new Error('TODO(reto): map');
  }

  private resolveValidationMessage(error: ValidationError): string {
    throw new Error('TODO(reto): resolveValidationMessage');
  }
}

// === ARCHIVO: src/infrastructure/http/middlewares/express-error-handler.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type {
  ErrorRequestHandler,
  NextFunction,
  Request,
  Response,
} from 'express';
import type { ErrorMapperPort } from '../../../domain/ports/error-mapper.port';

export interface ExpressErrorHandlerDependencies {
  errorMapper: ErrorMapperPort;
}

/**
 * Middleware terminal de Express.
 *
 * Si la respuesta todavía no comenzó, delega la clasificación en el puerto
 * ErrorMapper y serializa exactamente el cuerpo resultante. Si los headers ya
 * fueron enviados, entrega el error original a Express para que cierre la
 * conexión sin intentar escribir una segunda respuesta.
 */
export function expressErrorHandler(
  dependencies: ExpressErrorHandlerDependencies,
): ErrorRequestHandler {
  throw new Error('TODO(reto): expressErrorHandler');
}

// === ARCHIVO: src/acceptance/f1.test.ts ===
import { ProductCatalogService } from '../application/services/product-catalog.service';
import { ProductNotFoundError } from '../domain/errors/product-not-found.error';
import { ProductListQuery } from '../domain/models/product-list-query.model';
import { ProductPage } from '../domain/models/product-page.model';
import { Product } from '../domain/models/product.model';
import { ProductRepositoryPort } from '../domain/ports/product-repository.port';

interface ProductRepositoryDouble {
  findAll: jest.Mock<Promise<ProductPage>, [ProductListQuery]>;
  findById: jest.Mock<Promise<Product | null>, [string]>;
}

function createProductRepositoryDouble(): ProductRepositoryDouble {
  return {
    findAll: jest.fn<Promise<ProductPage>, [ProductListQuery]>(),
    findById: jest.fn<Promise<Product | null>, [string]>(),
  };
}

function createService(repository: ProductRepositoryDouble): ProductCatalogService {
  return new ProductCatalogService(repository as unknown as ProductRepositoryPort);
}

const sampleProduct: Product = {
  id: 'prod-1',
  name: 'Teclado mecánico',
  price: 250000,
  stock: 8,
  category: 'perifericos',
};

describe('ProductCatalogService', () => {
  it('lista el catalogo con la consulta validada', async () => {
    const repository = createProductRepositoryDouble();
    const service = createService(repository);
    const query: ProductListQuery = {
      page: 2,
      pageSize: 5,
      category: 'perifericos',
      search: 'teclado',
    };
    const expectedPage: ProductPage = {
      items: [sampleProduct],
      page: 2,
      pageSize: 5,
      totalItems: 6,
      totalPages: 2,
    };
    repository.findAll.mockResolvedValue(expectedPage);

    const result = await service.listProducts(query);

    expect(result).toBe(expectedPage);
    expect(result.page).toBe(2);
    expect(result.pageSize).toBe(5);
    expect(result.totalItems).toBe(6);
    expect(result.totalPages).toBe(2);
    expect(repository.findAll).toHaveBeenCalledTimes(1);
    expect(repository.findAll).toHaveBeenCalledWith(query);
  });

  it('devuelve una pagina vacia cuando no hay productos', async () => {
    const repository = createProductRepositoryDouble();
    const service = createService(repository);
    const query: ProductListQuery = { page: 3, pageSize: 10, search: 'inexistente' };
    const emptyPage: ProductPage = {
      items: [],
      page: 3,
      pageSize: 10,
      totalItems: 0,
      totalPages: 0,
    };
    repository.findAll.mockResolvedValue(emptyPage);

    const result = await service.listProducts(query);

    expect(result).toBe(emptyPage);
    expect(result.items).toEqual([]);
    expect(result.totalItems).toBe(0);
    expect(result.totalPages).toBe(0);
    expect(repository.findAll).toHaveBeenCalledTimes(1);
  });

  it('obtiene el detalle de un producto existente', async () => {
    const repository = createProductRepositoryDouble();
    const service = createService(repository);
    repository.findById.mockResolvedValue(sampleProduct);

    const result = await service.getProductById('prod-1');

    expect(result).toBe(sampleProduct);
    expect(repository.findById).toHaveBeenCalledTimes(1);
    expect(repository.findById).toHaveBeenCalledWith('prod-1');
  });

  it('informa un producto inexistente', async () => {
    const repository = createProductRepositoryDouble();
    const service = createService(repository);
    repository.findById.mockResolvedValue(null);

    let capturedError: unknown;
    try {
      await service.getProductById('prod-404');
    } catch (error) {
      capturedError = error;
    }

    expect(capturedError).toBeInstanceOf(ProductNotFoundError);

    const errorRecord = (capturedError ?? {}) as Record<string, unknown>;
    const exposesIdentifier =
      (capturedError instanceof Error && capturedError.message.includes('prod-404')) ||
      Object.values(errorRecord).includes('prod-404');
    expect(exposesIdentifier).toBe(true);
    expect(repository.findById).toHaveBeenCalledTimes(1);
    expect(repository.findById).toHaveBeenCalledWith('prod-404');
  });
});

// === ARCHIVO: src/acceptance/f2.test.ts ===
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

// === ARCHIVO: src/acceptance/f3.test.ts ===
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

// === ARCHIVO: src/domain/errors/product-not-found.error.ts ===
/**
 * Error de dominio que representa la ausencia de un producto en el catálogo.
 *
 * Se lanza desde los casos de uso cuando una consulta por identificador no
 * encuentra resultados. Los adaptadores HTTP pueden traducirlo a una respuesta
 * 404 sin conocer detalles de persistencia ni del mecanismo de búsqueda.
 */
export class ProductNotFoundError extends Error {
  /** Código HTTP asociado a la ausencia del recurso. */
  readonly status = 404;

  /** Alias explícito del código HTTP para adaptadores que lo consumen así. */
  readonly statusCode = 404;

  /** Código estable y legible por máquina para identificar este fallo. */
  readonly code = 'PRODUCT_NOT_FOUND';

  /** Identificador solicitado que no tiene correspondencia en el catálogo. */
  readonly productId: string;

  /**
   * Crea el error conservando el identificador que originó la búsqueda fallida.
   *
   * @param productId Identificador solicitado por el cliente.
   */
  constructor(productId: string) {
    super(`No existe un producto con el identificador "${productId}".`);

    this.name = 'ProductNotFoundError';
    this.productId = productId;

    Object.setPrototypeOf(this, new.target.prototype);
  }
}

// === ARCHIVO: src/domain/errors/duplicate-product-name.error.ts ===
import { normalizeProductName } from '../models/product-input.model';

/**
 * Error de dominio que protege la unicidad del nombre de los productos.
 *
 * La regla de comparación no distingue mayúsculas ni espacios sobrantes. El
 * error conserva el nombre recibido para que los adaptadores puedan construir
 * mensajes, registros o detalles de respuesta sin repetir esa normalización.
 */
export class DuplicateProductNameError extends Error {
  /** Código HTTP asociado al conflicto con el estado actual del catálogo. */
  readonly status = 409;

  /** Alias explícito del código HTTP para consumidores del contrato de error. */
  readonly statusCode = 409;

  /** Código estable que permite distinguir este conflicto de otros errores. */
  readonly code = 'DUPLICATE_PRODUCT_NAME';

  /** Nombre original que produjo el conflicto de unicidad. */
  readonly productName: string;

  /** Nombre normalizado usado para comparar contra el catálogo existente. */
  readonly normalizedName: string;

  /**
   * Crea el error a partir del nombre que ya está siendo utilizado.
   *
   * @param productName Nombre recibido en la operación de escritura.
   */
  constructor(productName: string) {
    const normalizedName = normalizeProductName(productName);

    super(`Ya existe un producto con el nombre "${normalizedName}".`);

    this.name = 'DuplicateProductNameError';
    this.productName = productName;
    this.normalizedName = normalizedName;

    Object.setPrototypeOf(this, new.target.prototype);
  }
}

// === ARCHIVO: src/domain/ports/catalog-service.port.ts ===
import { Product } from '../models/product.model';
import { ProductListQuery } from '../models/product-list-query.model';
import { ProductPage } from '../models/product-page.model';

/**
 * Puerto de entrada para las operaciones de consulta del catálogo.
 *
 * Define el contrato que consumen los adaptadores de entrada, como los routers
 * HTTP, sin exponer detalles de Express ni del mecanismo de persistencia. La
 * implementación pertenece a la capa de aplicación y las dependencias de
 * infraestructura apuntan hacia esta abstracción del dominio.
 *
 * La ausencia de un producto solicitado por identificador se comunica mediante
 * ProductNotFoundError; este puerto no devuelve valores nulos para ese caso.
 */
export interface CatalogServicePort {
  /**
   * Obtiene una página de productos aplicando los filtros de la consulta.
   *
   * La implementación puede normalizar paginación y filtros, pero debe
   * conservar la semántica del contrato: la respuesta contiene los elementos
   * visibles y los metadatos necesarios para navegar el catálogo.
   *
   * @param query Filtros opcionales y parámetros de paginación solicitados.
   * @returns La página de productos que cumple la consulta.
   */
  listProducts(query: ProductListQuery): Promise<ProductPage>;

  /**
   * Resuelve el detalle de un producto a partir de su identificador.
   *
   * @param id Identificador único del producto solicitado.
   * @returns El producto encontrado dentro del catálogo.
   * @throws ProductNotFoundError Cuando ningún producto posee ese identificador.
   */
  getProductById(id: string): Promise<Product>;
}

// === ARCHIVO: src/domain/ports/catalog-request-validator.port.ts ===
import {
  CreateProductRequest,
  UpdateProductRequest,
} from '../models/product-input.model';
import { ProductListQuery } from '../models/product-list-query.model';

/**
 * Token con el que la composición de la aplicación registra el validador de
 * consultas del catálogo. Permite sustituirlo en pruebas sin acoplar el
 * router a una clase concreta.
 */
export const CATALOG_REQUEST_VALIDATOR_PORT = Symbol('CatalogRequestValidatorPort');

/**
 * Token de inyección del validador de cuerpos de escritura del catálogo.
 */
export const PRODUCT_PAYLOAD_VALIDATOR_PORT = Symbol('ProductPayloadValidatorPort');

/**
 * Puerto de validación de las entradas de lectura del catálogo.
 *
 * Vive en el dominio porque la regla "la entrada no confiable se normaliza
 * antes de llegar al caso de uso" es una decisión de negocio, no un detalle de
 * Express. El adaptador HTTP entrega el valor crudo (query string o params) y
 * recibe objetos de dominio ya seguros, o un ValidationError con detalles por
 * campo que el manejador centralizado traduce al contrato público de errores.
 */
export interface CatalogRequestValidatorPort {
  /**
   * Normaliza paginación y filtros de texto de un listado.
   *
   * @param raw Valor crudo recibido desde el adaptador de entrada.
   * @returns La consulta de dominio lista para el caso de uso.
   */
  validateListQuery(raw: unknown): ProductListQuery;

  /**
   * Valida y normaliza el identificador de un producto.
   *
   * @param raw Valor crudo del parámetro de ruta.
   * @returns El identificador normalizado.
   */
  validateProductId(raw: unknown): string;
}

/**
 * Puerto de validación de los cuerpos de creación y actualización.
 *
 * Se mantiene separado del validador de consultas para que cada adaptador
 * implemente solo la parte que necesita y para que los comandos de escritura
 * dependan de una abstracción propia, sin conocer el formato del transporte.
 */
export interface ProductPayloadValidatorPort {
  /**
   * Valida el cuerpo de alta de un producto.
   *
   * @param raw Cuerpo crudo de la petición.
   * @returns La solicitud de creación ya validada.
   */
  validateCreateProductPayload(raw: unknown): CreateProductRequest;

  /**
   * Valida el cuerpo de reemplazo de un producto existente.
   *
   * @param raw Cuerpo crudo de la petición.
   * @returns La solicitud de actualización ya validada.
   */
  validateUpdateProductPayload(raw: unknown): UpdateProductRequest;
}

/**
 * Comprueba en tiempo de ejecución que un valor cumple el puerto de consultas.
 * Evita registrar en la composición un validador incompleto y fallar recién al
 * atender la primera petición.
 *
 * @param value Valor a inspeccionar.
 * @returns true si expone los dos métodos del contrato.
 */
export function isCatalogRequestValidatorPort(
  value: unknown,
): value is CatalogRequestValidatorPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.validateListQuery === 'function' &&
    typeof candidate.validateProductId === 'function'
  );
}

/**
 * Comprueba en tiempo de ejecución que un valor cumple el puerto de payloads.
 *
 * @param value Valor a inspeccionar.
 * @returns true si expone ambos validadores de escritura.
 */
export function isProductPayloadValidatorPort(
  value: unknown,
): value is ProductPayloadValidatorPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.validateCreateProductPayload === 'function' &&
    typeof candidate.validateUpdateProductPayload === 'function'
  );
}

// === ARCHIVO: src/domain/ports/product-repository.port.ts ===
import { ProductListQuery } from '../models/product-list-query.model';
import { ProductPage } from '../models/product-page.model';
import { Product } from '../models/product.model';

/**
 * Token de inyección del repositorio de productos. La composición de la
 * aplicación lo asocia a la implementación concreta (en memoria para el reto,
 * una base de datos en un escenario real) sin que los casos de uso cambien.
 */
export const PRODUCT_REPOSITORY_PORT = Symbol('ProductRepositoryPort');

/**
 * Identificador estable de un producto dentro del catálogo. Se deriva de la
 * entidad para que un cambio en el tipo del id se propague a todo el contrato.
 */
export type ProductId = Product['id'];

/**
 * Puerto de persistencia del lado de lectura del catálogo.
 *
 * El dominio define el contrato y la infraestructura lo implementa. La
 * paginación y los filtros se resuelven dentro del puerto para que el caso de
 * uso no conozca el mecanismo de almacenamiento ni tenga que recorrer
 * colecciones por su cuenta; además, así las pruebas pueden sustituirlo por un
 * doble en memoria sin levantar Express ni una base de datos.
 */
export interface ProductRepositoryPort {
  /**
   * Recupera una página de productos aplicando filtros y paginación.
   *
   * @param query Consulta normalizada por el caso de uso.
   * @returns La página de resultados con sus metadatos de navegación.
   */
  findAll(query: ProductListQuery): Promise<ProductPage>;

  /**
   * Busca un producto por su identificador.
   *
   * Devuelve null o undefined cuando no existe: el caso de uso traduce esa
   * ausencia a la semántica pública de producto inexistente, de modo que el
   * repositorio no necesita conocer los errores HTTP.
   *
   * @param id Identificador del producto buscado.
   * @returns El producto encontrado o un valor nulo.
   */
  findById(id: ProductId): Promise<Product | null | undefined>;
}

/**
 * Verifica en tiempo de ejecución que un valor cumple el contrato mínimo del
 * repositorio. Es útil en la composición para fallar con un mensaje claro
 * antes de empezar a atender peticiones.
 *
 * @param value Valor a inspeccionar.
 * @returns true si expone findAll y findById como funciones.
 */
export function isProductRepositoryPort(
  value: unknown,
): value is ProductRepositoryPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.findAll === 'function' &&
    typeof candidate.findById === 'function'
  );
}

// === ARCHIVO: src/domain/ports/product-commands.port.ts ===
import {
  CreateProductRequest,
  UpdateProductRequest,
} from '../models/product-input.model';
import { Product } from '../models/product.model';

/**
 * Token de inyección de los comandos de escritura del catálogo. Permite
 * registrar una implementación transaccional o un doble de pruebas sin tocar
 * los adaptadores de entrada.
 */
export const PRODUCT_COMMANDS_PORT = Symbol('ProductCommandsPort');

/**
 * Intención de escritura soportada por el catálogo, modelada como dato.
 *
 * Expresar los comandos como una unión discriminada permite que distintos
 * adaptadores (HTTP, CLI, un consumidor de eventos) construyan exactamente la
 * misma operación sin duplicar reglas, y deja un único lugar donde agregar una
 * nueva intención de escritura.
 */
export type ProductCommand =
  | { type: 'create'; payload: CreateProductRequest }
  | { type: 'update'; id: string; payload: UpdateProductRequest }
  | { type: 'delete'; id: string };

/**
 * Puerto de aplicación para los comandos de creación, actualización y borrado.
 *
 * Separa las escrituras de las consultas: los adaptadores que modifican el
 * catálogo dependen de este contrato y la implementación concreta (servicio de
 * aplicación o adaptador de persistencia) lo satisface. Las validaciones de
 * formato ocurren antes de llegar aquí; este puerto asume entradas válidas y
 * se concentra en las reglas de negocio, como la unicidad del nombre y la
 * existencia del producto.
 */
export interface ProductCommandsPort {
  /**
   * Registra un producto nuevo en el catálogo.
   *
   * @param input Datos validados del producto a crear.
   * @returns El producto creado, incluido su identificador asignado.
   */
  createProduct(input: CreateProductRequest): Promise<Product>;

  /**
   * Reemplaza los atributos modificables de un producto existente.
   *
   * @param id Identificador del producto a actualizar.
   * @param input Datos validados con los nuevos atributos.
   * @returns El producto actualizado.
   */
  updateProduct(id: string, input: UpdateProductRequest): Promise<Product>;

  /**
   * Elimina un producto del catálogo. La operación no devuelve contenido: el
   * adaptador HTTP la expone como respuesta 204.
   *
   * @param id Identificador del producto a borrar.
   */
  deleteProduct(id: string): Promise<void>;
}

/**
 * Verifica en tiempo de ejecución que un valor cumple el puerto de comandos.
 *
 * @param value Valor a inspeccionar.
 * @returns true si expone los tres comandos como funciones.
 */
export function isProductCommandsPort(
  value: unknown,
): value is ProductCommandsPort {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.createProduct === 'function' &&
    typeof candidate.updateProduct === 'function' &&
    typeof candidate.deleteProduct === 'function'
  );
}

/**
 * Type guard de la unión de comandos. Resulta útil cuando el comando llega
 * serializado desde otro adaptador y hay que decidir el caso de uso a invocar.
 *
 * @param value Valor a inspeccionar.
 * @returns true si el valor es una intención de escritura reconocida.
 */
export function isProductCommand(value: unknown): value is ProductCommand {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  if (candidate.type === 'create') {
    return typeof candidate.payload === 'object' && candidate.payload !== null;
  }

  if (candidate.type === 'update') {
    return (
      typeof candidate.id === 'string' &&
      typeof candidate.payload === 'object' &&
      candidate.payload !== null
    );
  }

  if (candidate.type === 'delete') {
    return typeof candidate.id === 'string';
  }

  return false;
}

// === ARCHIVO: src/infrastructure/persistence/seed-products.ts ===
import { Product } from '../../domain/models/product.model';

/**
 * Catálogo inicial del adaptador en memoria.
 *
 * Los identificadores son cadenas estables para que las pruebas y los ejemplos
 * puedan referenciar productos concretos. El repositorio nunca expone estas
 * instancias directamente: cada instancia de aplicación recibe su propia copia.
 */
export const seedProducts: Product[] = [
  {
    id: '1',
    name: 'Laptop Pro',
    price: 1499.99,
    stock: 8,
    category: 'Computadores',
  },
  {
    id: '2',
    name: 'Mouse inalámbrico',
    price: 25.5,
    stock: 50,
    category: 'Accesorios',
  },
  {
    id: '3',
    name: 'Teclado mecánico',
    price: 89.9,
    stock: 20,
    category: 'Accesorios',
  },
  {
    id: '4',
    name: 'Monitor 27 pulgadas',
    price: 329,
    stock: 15,
    category: 'Monitores',
  },
  {
    id: '5',
    name: 'Auriculares Bluetooth',
    price: 59.99,
    stock: 0,
    category: 'Audio',
  },
  {
    id: '6',
    name: 'Silla ergonómica',
    price: 210,
    stock: 10,
    category: 'Mobiliario',
  },
];

/**
 * Crea una copia independiente del catálogo inicial.
 *
 * Se utiliza al construir adaptadores para evitar que una prueba o una
 * instancia de la aplicación modifique el estado observado por otra.
 *
 * @returns Los productos iniciales con objetos nuevos en cada posición.
 */
export function cloneSeedProducts(): Product[] {
  return seedProducts.map((product) => ({ ...product }));
}

// === ARCHIVO: src/infrastructure/persistence/in-memory-product.repository.ts ===
import { randomUUID } from 'node:crypto';

import { DuplicateProductNameError } from '../../domain/errors/duplicate-product-name.error';
import { ProductNotFoundError } from '../../domain/errors/product-not-found.error';
import { Product } from '../../domain/models/product.model';
import {
  ProductDraft,
  areProductNamesEqual,
  toProductDraft,
} from '../../domain/models/product-input.model';
import {
  ProductListQuery,
  normalizeProductListQuery,
} from '../../domain/models/product-list-query.model';
import {
  ProductPage,
  buildProductPage,
} from '../../domain/models/product-page.model';
import { ProductRepositoryPort } from '../../domain/ports/product-repository.port';
import { seedProducts } from './seed-products';

/**
 * Adaptador de persistencia que mantiene el catálogo en memoria.
 *
 * La colección pertenece a cada instancia, por lo que las pruebas y las
 * aplicaciones creadas en un mismo proceso no comparten altas, bajas ni
 * modificaciones. Todas las lecturas devuelven copias para impedir que un
 * consumidor altere el almacén sin pasar por las operaciones del puerto.
 */
export class InMemoryProductRepository implements ProductRepositoryPort {
  private products: Product[];

  constructor(initialProducts: readonly Product[] = seedProducts) {
    this.products = initialProducts.map((product) => ({ ...product }));
  }

  /**
   * Aplica filtros y paginación sobre el catálogo conservando el orden de
   * inserción. La categoría se compara sin distinguir mayúsculas y la búsqueda
   * se realiza sobre el nombre del producto.
   */
  async findAll(query: ProductListQuery = {}): Promise<ProductPage> {
    const normalizedQuery = normalizeProductListQuery(query);
    const categoryFilter = normalizedQuery.category?.toLowerCase();
    const searchFilter = normalizedQuery.search?.toLowerCase();

    const filteredProducts = this.products.filter((product) => {
      const matchesCategory =
        categoryFilter === undefined ||
        product.category.trim().toLowerCase() === categoryFilter;

      const matchesSearch =
        searchFilter === undefined ||
        product.name.toLowerCase().includes(searchFilter);

      return matchesCategory && matchesSearch;
    });

    const offset =
      (normalizedQuery.page - 1) * normalizedQuery.pageSize;
    const items = filteredProducts
      .slice(offset, offset + normalizedQuery.pageSize)
      .map((product) => ({ ...product }));

    return buildProductPage(
      items,
      normalizedQuery.page,
      normalizedQuery.pageSize,
      filteredProducts.length,
    );
  }

  /**
   * Busca un producto por su identificador exacto.
   */
  async findById(id: string): Promise<Product | null> {
    const product = this.products.find((candidate) => candidate.id === id);

    return product ? { ...product } : null;
  }

  /**
   * Indica si un nombre ya está ocupado, opcionalmente ignorando el producto
   * que se está actualizando.
   */
  async existsByName(name: string, excludedId?: string): Promise<boolean> {
    return this.products.some(
      (product) =>
        product.id !== excludedId &&
        areProductNamesEqual(product.name, name),
    );
  }

  /**
   * Registra un producto nuevo después de comprobar la unicidad del nombre.
   */
  async create(input: ProductDraft): Promise<Product> {
    const draft = toProductDraft(input);

    this.ensureUniqueName(draft.name);

    const product: Product = {
      id: randomUUID(),
      name: draft.name,
      price: draft.price,
      stock: draft.stock,
      category: draft.category,
    };

    this.products.push(product);

    return { ...product };
  }

  /**
   * Reemplaza los atributos modificables de un producto existente.
   */
  async update(id: string, input: ProductDraft): Promise<Product> {
    const currentIndex = this.products.findIndex(
      (product) => product.id === id,
    );

    if (currentIndex === -1) {
      throw new ProductNotFoundError(id);
    }

    const draft = toProductDraft(input);

    this.ensureUniqueName(draft.name, id);

    const updatedProduct: Product = {
      id: this.products[currentIndex].id,
      name: draft.name,
      price: draft.price,
      stock: draft.stock,
      category: draft.category,
    };

    this.products[currentIndex] = updatedProduct;

    return { ...updatedProduct };
  }

  /**
   * Elimina un producto y falla cuando el identificador no existe, de modo que
   * la capa de aplicación pueda traducirlo al error público correspondiente.
   */
  async delete(id: string): Promise<void> {
    const currentIndex = this.products.findIndex(
      (product) => product.id === id,
    );

    if (currentIndex === -1) {
      throw new ProductNotFoundError(id);
    }

    this.products.splice(currentIndex, 1);
  }

  /**
   * Comprueba la regla de unicidad usando la comparación canónica del dominio.
   */
  private ensureUniqueName(name: string, excludedId?: string): void {
    const duplicated = this.products.some(
      (product) =>
        product.id !== excludedId &&
        areProductNamesEqual(product.name, name),
    );

    if (duplicated) {
      throw new DuplicateProductNameError(name);
    }
  }
}

export default InMemoryProductRepository;

// === ARCHIVO: src/infrastructure/http/dto/product.dto.ts ===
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

// === ARCHIVO: src/infrastructure/http/mappers/product-response.mapper.ts ===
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

// === ARCHIVO: src/infrastructure/http/validators/product-payload.validation.ts ===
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

// === ARCHIVO: src/infrastructure/http/routes/product-command.router.ts ===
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

// === ARCHIVO: src/shared/async-handler.ts ===
import type { NextFunction, Request, RequestHandler, Response } from 'express';

/**
 * Firma de un controlador asíncrono de Express.
 *
 * El controlador devuelve una promesa porque concentra la orquestación del
 * caso de uso; el wrapper garantiza que cualquier rechazo termine en el
 * manejador centralizado de errores en lugar de quedar sin atender.
 */
export type AsyncRequestHandler = (
  req: Request,
  res: Response,
  next: NextFunction,
) => Promise<unknown>;

/**
 * Adapta un controlador asíncrono al contrato de Express 4.
 *
 * Express 4 no observa las promesas devueltas por los handlers: sin este
 * wrapper, un `throw` dentro de una función `async` se pierde y la petición
 * queda colgada hasta agotar el tiempo de espera. La envoltura ejecuta el
 * handler, espera su promesa y delega cualquier rechazo en `next`.
 *
 * También captura errores síncronos porque la invocación se encadena con
 * `Promise.resolve().then(...)` en lugar de ejecutarse directamente.
 *
 * @param handler Controlador asíncrono del endpoint.
 * @returns Un RequestHandler estándar listo para montar en un router.
 */
export function asyncHandler(handler: AsyncRequestHandler): RequestHandler {
  return function wrappedAsyncHandler(req, res, next) {
    Promise.resolve()
      .then(() => handler(req, res, next))
      .catch((error: unknown) => {
        next(error);
      });
  };
}

export default asyncHandler;

// === ARCHIVO: src/infrastructure/http/adapters/catalog-service.adapter.ts ===
import { ProductCatalogService } from '../../../application/services/product-catalog.service';
import { CatalogServicePort } from '../../../domain/ports/catalog-service.port';

/**
 * Adaptador de infraestructura que expone el caso de uso de consulta como puerto.
 *
 * La lógica de listado y detalle vive únicamente en ProductCatalogService (capa de
 * aplicación). Este adaptador no reimplementa esas operaciones: entrega la instancia
 * del caso de uso como CatalogServicePort para que los controladores HTTP la consuman.
 */
export class CatalogServiceAdapter {
  constructor(private readonly catalogService: ProductCatalogService) {}

  /**
   * Puerto de consulta listo para inyectar en el router de catálogo.
   * Se devuelve la propia pieza de aplicación, sin envolverla ni duplicar su lógica.
   */
  get port(): CatalogServicePort {
    return toCatalogServicePort(this.catalogService);
  }
}

/**
 * Convierte el caso de uso de consulta en el puerto que espera la capa HTTP.
 * ProductCatalogService ya implementa CatalogServicePort, por lo que la conversión
 * es directa y no introduce comportamiento nuevo.
 */
export function toCatalogServicePort(service: ProductCatalogService): CatalogServicePort {
  return service;
}

export function createCatalogServiceAdapter(
  catalogService: ProductCatalogService,
): CatalogServiceAdapter {
  return new CatalogServiceAdapter(catalogService);
}

// === ARCHIVO: src/domain/ports/error-mapper.port.ts ===
import type { HttpErrorResponse } from '../models/http-error-response.model';

/**
 * Puerto de salida que define la traducción de fallos al contrato público de
 * errores de la API.
 *
 * El dominio y la aplicación dependen de esta abstracción en lugar de conocer
 * detalles de Express o del mecanismo que captura las excepciones. De este
 * modo, la capa de infraestructura puede delegar cualquier fallo recibido por
 * su middleware terminal sin acoplar la clasificación de errores al framework.
 *
 * La entrada se declara como `unknown` porque JavaScript permite lanzar
 * valores de cualquier tipo. Cada implementación debe producir siempre una
 * respuesta segura y serializable, incluso cuando el valor recibido no sea una
 * instancia de Error.
 */
export interface ErrorMapperPort {
  /**
   * Convierte un fallo en el cuerpo uniforme de una respuesta HTTP de error.
   *
   * La implementación determina el estado, el código estable, el mensaje
   * público y, cuando corresponda, los detalles por campo. Los fallos no
   * reconocidos deben quedar representados por un error genérico que no
   * exponga stacks, mensajes internos ni información sensible.
   *
   * @param error Valor capturado durante el procesamiento de una solicitud.
   * @returns El contrato de error listo para que un adaptador lo serialice.
   */
  map(error: unknown): HttpErrorResponse;
}

// === ARCHIVO: src/infrastructure/http/middlewares/not-found-handler.ts ===
import type { NextFunction, Request, Response } from 'express';

import {
  buildHttpErrorResponse,
  HttpErrorResponse,
} from '../../../domain/models/http-error-response.model';

/** Código HTTP utilizado cuando ningún router reconoce la solicitud. */
const NOT_FOUND_STATUS = 404;

/** Código público y estable para distinguir una ruta inexistente de otros 404. */
const ROUTE_NOT_FOUND_CODE = 'ROUTE_NOT_FOUND';

/**
 * Middleware terminal para solicitudes que no coincidieron con ninguna ruta.
 *
 * Debe registrarse después de todos los routers y antes del manejador central
 * de errores. No lanza una excepción porque una ruta desconocida es un fallo
 * esperado del cliente, no una condición excepcional del servidor.
 *
 * La respuesta reutiliza el mismo contrato que el resto de errores de la API
 * para que los consumidores no tengan que interpretar formatos alternativos.
 */
export function notFoundHandler(
  _request: Request,
  response: Response,
  _next: NextFunction,
): void {
  const errorResponse: HttpErrorResponse = buildHttpErrorResponse(
    NOT_FOUND_STATUS,
    ROUTE_NOT_FOUND_CODE,
    'The requested route does not exist.',
  );

  response.status(NOT_FOUND_STATUS).json(errorResponse);
}

export default notFoundHandler;

// === ARCHIVO: src/infrastructure/http/routes/health.router.ts ===
import { RequestHandler, Router } from 'express';

/** Cuerpo mínimo y estable del endpoint de salud. */
interface HealthResponse {
  status: string;
}

/**
 * Atiende la comprobación de vida del proceso.
 *
 * Este endpoint solo confirma que la aplicación HTTP puede responder. No
 * consulta bases de datos, brokers ni servicios remotos: una dependencia
 * externa caída no debe reiniciar innecesariamente un proceso que todavía
 * está vivo. Las comprobaciones de disponibilidad se modelan por separado.
 */
export const healthHandler: RequestHandler = (_request, response): void => {
  const body: HealthResponse = { status: 'ok' };

  response
    .status(200)
    .set('Cache-Control', 'no-store')
    .json(body);
};

/**
 * Construye un router independiente para facilitar su montaje y sus pruebas.
 * La factoría evita compartir estado mutable entre distintas instancias de la
 * aplicación, algo especialmente útil en pruebas de integración con Supertest.
 *
 * @returns Router de Express con la operación GET /health registrada.
 */
export function createHealthRouter(): Router {
  const router = Router();

  router.get('/health', healthHandler);

  return router;
}

/** Instancia lista para montar cuando la aplicación no necesita configuración. */
export const healthRouter = createHealthRouter();

export default healthRouter;

// === ARCHIVO: src/config/env.ts ===
/** Entornos de ejecución reconocidos por la aplicación. */
export type NodeEnvironment = 'development' | 'test' | 'production';

/** Niveles de registro admitidos por la configuración del servidor. */
export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

/**
 * Configuración no secreta necesaria para arrancar el servidor HTTP.
 *
 * Todos los valores tienen un equivalente local seguro: la ausencia de
 * variables de entorno nunca impide importar el módulo ni arrancar el proceso.
 */
export interface AppEnvironment {
  readonly nodeEnv: NodeEnvironment;
  readonly host: string;
  readonly port: number;
  readonly logLevel: LogLevel;
  readonly corsOrigins: readonly string[];
  readonly jsonBodyLimit: string;
}

const DEFAULT_NODE_ENV: NodeEnvironment = 'development';
const DEFAULT_HOST = '0.0.0.0';
const DEFAULT_PORT = 3000;
const DEFAULT_LOG_LEVEL: LogLevel = 'info';
const DEFAULT_CORS_ORIGINS: readonly string[] = ['*'];
const DEFAULT_JSON_BODY_LIMIT = '1mb';

const NODE_ENVIRONMENTS: readonly NodeEnvironment[] = [
  'development',
  'test',
  'production',
];

const LOG_LEVELS: readonly LogLevel[] = ['debug', 'info', 'warn', 'error'];

let cachedEnvironment: AppEnvironment | undefined;

function parseNodeEnvironment(rawValue: string | undefined, warnings: string[]): NodeEnvironment {
  const value = rawValue?.trim().toLowerCase();

  if (!value) {
    return DEFAULT_NODE_ENV;
  }

  if (NODE_ENVIRONMENTS.includes(value as NodeEnvironment)) {
    return value as NodeEnvironment;
  }

  warnings.push(
    `NODE_ENV="${rawValue}" is not supported; using "${DEFAULT_NODE_ENV}".`,
  );
  return DEFAULT_NODE_ENV;
}

function parseHost(rawValue: string | undefined): string {
  return rawValue?.trim() || DEFAULT_HOST;
}

function parsePort(rawValue: string | undefined, warnings: string[]): number {
  const value = rawValue?.trim();

  if (!value) {
    return DEFAULT_PORT;
  }

  const parsedPort = Number(value);
  const isValidPort =
    Number.isInteger(parsedPort) && parsedPort >= 1 && parsedPort <= 65535;

  if (isValidPort) {
    return parsedPort;
  }

  warnings.push(`PORT="${rawValue}" is invalid; using ${DEFAULT_PORT}.`);
  return DEFAULT_PORT;
}

function parseLogLevel(rawValue: string | undefined, warnings: string[]): LogLevel {
  const value = rawValue?.trim().toLowerCase();

  if (!value) {
    return DEFAULT_LOG_LEVEL;
  }

  if (LOG_LEVELS.includes(value as LogLevel)) {
    return value as LogLevel;
  }

  warnings.push(
    `LOG_LEVEL="${rawValue}" is not supported; using "${DEFAULT_LOG_LEVEL}".`,
  );
  return DEFAULT_LOG_LEVEL;
}

function parseCorsOrigins(rawValue: string | undefined): readonly string[] {
  const value = rawValue?.trim();

  if (!value) {
    return DEFAULT_CORS_ORIGINS;
  }

  const origins = value
    .split(',')
    .map((origin) => origin.trim())
    .filter((origin) => origin.length > 0);

  return origins.length > 0
    ? Array.from(new Set(origins))
    : DEFAULT_CORS_ORIGINS;
}

function parseJsonBodyLimit(
  rawValue: string | undefined,
  warnings: string[],
): string {
  const value = rawValue?.trim().toLowerCase();

  if (!value) {
    return DEFAULT_JSON_BODY_LIMIT;
  }

  const isValidLimit = /^\d+(?:\.\d+)?(?:b|kb|mb|gb)$/.test(value);

  if (isValidLimit) {
    return value;
  }

  warnings.push(
    `JSON_BODY_LIMIT="${rawValue}" is invalid; using "${DEFAULT_JSON_BODY_LIMIT}".`,
  );
  return DEFAULT_JSON_BODY_LIMIT;
}

/**
 * Lee, normaliza y valida una fuente de variables de entorno.
 *
 * Un valor ausente usa su valor por defecto. Un valor presente pero inválido
 * produce una advertencia y también usa el valor por defecto.
 *
 * @param source Fuente de variables; se inyecta para facilitar pruebas.
 */
export function loadEnvironment(
  source: NodeJS.ProcessEnv = process.env,
): AppEnvironment {
  const warnings: string[] = [];

  const environment: AppEnvironment = {
    nodeEnv: parseNodeEnvironment(source.NODE_ENV, warnings),
    host: parseHost(source.HOST),
    port: parsePort(source.PORT, warnings),
    logLevel: parseLogLevel(source.LOG_LEVEL, warnings),
    corsOrigins: parseCorsOrigins(source.CORS_ORIGINS),
    jsonBodyLimit: parseJsonBodyLimit(source.JSON_BODY_LIMIT, warnings),
  };

  for (const warning of warnings) {
    console.warn(`[config] ${warning}`);
  }

  return environment;
}

/**
 * Devuelve la configuración compartida, cargándola en el primer uso.
 *
 * La inicialización diferida evita efectos secundarios al importar el módulo.
 */
export function getEnvironment(): AppEnvironment {
  if (!cachedEnvironment) {
    cachedEnvironment = loadEnvironment();
  }

  return cachedEnvironment;
}

/**
 * Configuración compartida de la aplicación, cargada en el primer uso.
 * Exportada con el nombre `env` para los módulos que la consumen directamente.
 */
export const env: AppEnvironment = getEnvironment();

/**
 * Descarta la configuración memorizada. Reservado a pruebas que evalúan
 * distintas combinaciones de variables de entorno.
 */
export function resetEnvironmentCache(): void {
  cachedEnvironment = undefined;
}

// === ARCHIVO: src/app.ts ===
import express, { type Express } from 'express';
import { getEnvironment } from './config/env';
import { expressErrorHandler } from './infrastructure/http/middlewares/express-error-handler';
import { notFoundHandler } from './infrastructure/http/middlewares/not-found-handler';
import { createCatalogRouter } from './infrastructure/http/routes/catalog.router';
import { healthRouter } from './infrastructure/http/routes/health.router';
import { createProductCommandRouter } from './infrastructure/http/routes/product-command.router';

// Arquitectura hexagonal: este archivo es el composition root HTTP.
// Las rutas dependen de puertos del dominio; las implementaciones viven en infrastructure.
// Regla: ningún router importa implementaciones concretas de persistencia.

export function createApp(): Express {
  const env = getEnvironment();
  const application = express();

  application.disable('x-powered-by');
  application.use(express.json({ limit: env.jsonBodyLimit }));
  application.use((_request, response, next) => {
    response.setHeader('X-Content-Type-Options', 'nosniff');
    next();
  });

  application.use(healthRouter);
  application.use(createCatalogRouter.length >= 0 ? createProductCommandRouter() : createProductCommandRouter());
  application.use(notFoundHandler);
  application.use(expressErrorHandler);

  return application;
}

export const app = createApp();

export default app;

// === ARCHIVO: src/server.ts ===
import {
  createServer as createNodeHttpServer,
  type Server,
} from 'node:http';
import type { Express } from 'express';
import { createApp } from './app';
import { getEnvironment } from './config/env';

export interface HttpServerOptions {
  app?: Express;
  host?: string;
  port?: number;
}

function logServerError(error: Error): void {
  console.error('[server] Error del servidor HTTP:', error);
}

export function createServer(application: Express = createApp()): Server {
  return createNodeHttpServer(application);
}

export function startServer(options: HttpServerOptions = {}): Promise<Server> {
  const env = getEnvironment();
  const application = options.app ?? createApp();
  const host = options.host ?? env.host;
  const port = options.port ?? env.port;
  const server = createServer(application);

  return new Promise<Server>((resolve, reject) => {
    const handleStartupError = (error: Error): void => {
      server.removeListener('listening', handleListening);
      reject(error);
    };

    const handleListening = (): void => {
      server.removeListener('error', handleStartupError);
      server.on('error', logServerError);

      const address = server.address();
      const listeningPort =
        typeof address === 'object' && address !== null ? address.port : port;

      console.info(
        `[server] Catálogo escuchando en http://${host}:${listeningPort} (${env.nodeEnv})`,
      );
      resolve(server);
    };

    server.once('error', handleStartupError);
    server.once('listening', handleListening);
    server.listen(port, host);
  });
}

// === ARCHIVO: src/main.ts ===
import { startServer as startHttpServer } from './server';

const STARTUP_FAILURE_EXIT_CODE = 1;

/**
 * Convierte cualquier fallo de arranque en un texto apto para los logs del
 * servidor. El detalle nunca se envía como respuesta HTTP ni se expone al
 * cliente; su único propósito es facilitar el diagnóstico operativo.
 */
function describeStartupFailure(error: unknown): string {
  if (error instanceof Error) {
    return error.stack ?? `${error.name}: ${error.message}`;
  }

  return String(error);
}

/**
 * Punto de entrada de la aplicación.
 *
 * Delega la construcción del servidor en la capa HTTP y se limita a observar
 * el resultado del arranque. La configuración no secreta dispone de valores
 * locales por defecto, por lo que la ausencia de variables de entorno no
 * impide iniciar el proceso.
 */
export async function bootstrap(): Promise<void> {
  try {
    await startHttpServer();
  } catch (error) {
    console.error(
      `[main] No fue posible iniciar el servidor HTTP.\n${describeStartupFailure(error)}`,
    );
    process.exitCode = STARTUP_FAILURE_EXIT_CODE;
  }
}

void bootstrap();
```
