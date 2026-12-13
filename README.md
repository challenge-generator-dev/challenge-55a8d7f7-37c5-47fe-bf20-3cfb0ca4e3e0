# Exposición del catálogo de productos

El sistema debe exponer un catálogo de productos a través de endpoints REST. Los productos tienen nombre, precio, stock y categoría. El sistema debe validar que los nombres no sean duplicados y que los precios no sean negativos. Además, debe manejar los errores de manera centralizada.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | Construccion de APIs REST con Express |
| **Nivel** | advanced-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 8 horas |

## Stack

- **Lenguaje:** TypeScript 5.7
- **Framework:** Express 4
- **Version:** Node.js 22

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y ejecutar el comando de verificación antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y ejecuta `npm install --no-audit --no-fund && npm run build` en la raíz del repositorio.
- Si el comando falla, revisa el mensaje: puede deberse a bloques de práctica (`TODO(reto)`) todavía vacíos; el resto del repositorio no debería romperlo.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** Ejecuta `npm install --no-audit --no-fund && npm run build`; debe terminar sin errores. Si falla, revisa el mensaje antes de tocar código.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Definición de endpoints

**Objetivo:** Definir los endpoints necesarios para exponer el catálogo de productos.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Documentar GET /products y GET /products/:id, incluyendo parámetros, paginación, respuestas exitosas y errores 400, 404 y 500.
- Anclar el contrato a ProductCatalogService: el listado y el detalle deben expresarse como comportamientos verificables, sin implementar todavía el enrutamiento Express.
- Precisar que la ausencia de productos produce una colección vacía y que la ausencia de un identificador consultado produce ProductNotFoundError.

**Entregable:** Contrato REST del catálogo documentado y respaldado por un caso de uso ejecutable de consulta de productos.

<details>
<summary>Pistas de conocimiento</summary>

- Considera los diferentes métodos HTTP y su uso apropiado.
- Piensa en cómo estructurar la URL para que sea intuitiva y descriptiva.

</details>

### Fase 2: Implementación de validaciones

**Objetivo:** Implementar las validaciones definidas en la fase anterior.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Implementar las validaciones para los nombres y precios de los productos.
- Asegurar que los nombres no sean duplicados y que los precios no sean negativos.

**Entregable:** Código que implementa las validaciones definidas.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza las herramientas de validación proporcionadas por Express.
- Considera cómo manejar los errores de validación de manera centralizada.

</details>

### Fase 3: Manejo centralizado de errores

**Objetivo:** Implementar un manejo centralizado de errores para los endpoints.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Implementar un middleware para manejar los errores de los endpoints.
- Asegurar que los errores se manejen de manera consistente y se devuelvan al cliente de manera adecuada.

**Entregable:** Código que implementa el manejo centralizado de errores.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza middlewares de Express para manejar los errores.
- Considera cómo devolver los errores al cliente de manera adecuada.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué son los endpoints REST y cómo se utilizan en este reto?
- **paraQueSirve**: ¿Para qué sirven las validaciones en este reto?
- **comoSeUsa**: ¿Cómo se implementan las validaciones y el manejo de errores en este reto?
- **erroresComunes**: ¿Cuáles son los errores comunes que pueden ocurrir al implementar las validaciones y el manejo de errores?
- **queDecisionesImplica**: ¿Qué decisiones implica el manejo centralizado de errores en este reto?

## Criterios de Evaluacion

- Definición de endpoints REST para exponer el catálogo de productos.
- Implementación de validaciones para nombres y precios de productos.
- Manejo centralizado de errores en los endpoints.

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Definición de endpoints | Modelar casos de uso de consulta y aislar el acceso al catálogo detrás de un puerto. | `src/application/services/product-catalog.service.ts:ProductCatalogService` | El contrato identifica los endpoints, sus entradas, sus respuestas y las reglas de validación que se implementarán después.; El listado obtiene los productos exclusivamente mediante ProductRepository y conserva los metadatos de paginación.; Una consulta sin coincidencias devuelve una página vacía y un detalle inexistente produce un error de producto no encontrado. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f2 — Implementación de validaciones | Validar y normalizar entradas no confiables antes de alcanzar los casos de uso. | `src/application/validators/product-request.validator.ts:ProductRequestValidator` | La paginación omitida se normaliza a page=1 y pageSize=20, y solo se aceptan valores dentro de los límites documentados.; El router entrega al servicio únicamente datos validados y normalizados.; Toda entrada inválida se delega mediante next sin invocar el servicio de catálogo ni escribir una respuesta parcial.; Los endpoints de listado y detalle conservan respuestas exitosas y delegan los errores de negocio. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Implementación de validaciones | Construir endpoints Express delgados que validan, delegan y propagan errores. | `src/infrastructure/http/routes/catalog.router.ts:createCatalogRouter` | La paginación omitida se normaliza a page=1 y pageSize=20, y solo se aceptan valores dentro de los límites documentados.; El router entrega al servicio únicamente datos validados y normalizados.; Toda entrada inválida se delega mediante next sin invocar el servicio de catálogo ni escribir una respuesta parcial.; Los endpoints de listado y detalle conservan respuestas exitosas y delegan los errores de negocio. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f3 — Manejo centralizado de errores | Centralizar la traducción segura de fallos a un contrato público de errores. | `src/application/mappers/api-error.mapper.ts:ApiErrorMapper` | Los errores de validación, producto inexistente y fallos desconocidos se traducen de forma consistente a respuestas 400, 404 y 500.; Las respuestas públicas no exponen stacks, mensajes internos ni detalles de infraestructura.; El middleware Express es el único punto que escribe la respuesta de error de los endpoints.; Si la respuesta ya comenzó, el middleware delega el error original sin intentar escribirla nuevamente. | `src/acceptance/f3.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |
| f3 — Manejo centralizado de errores | Integrar el contrato de errores como middleware terminal de Express. | `src/infrastructure/http/middlewares/express-error-handler.ts:expressErrorHandler` | Los errores de validación, producto inexistente y fallos desconocidos se traducen de forma consistente a respuestas 400, 404 y 500.; Las respuestas públicas no exponen stacks, mensajes internos ni detalles de infraestructura.; El middleware Express es el único punto que escribe la respuesta de error de los endpoints.; Si la respuesta ya comenzó, el middleware delega el error original sin intentar escribirla nuevamente. | `src/acceptance/f3.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

## Verificacion

Ejecuta este comando; debe terminar sin errores. Si falla, revisa el mensaje antes de tocar codigo:

```bash
npm install --no-audit --no-fund && npm run build
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*
