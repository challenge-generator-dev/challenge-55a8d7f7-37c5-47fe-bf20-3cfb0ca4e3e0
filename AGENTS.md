# AGENTS.md

Instrucciones para el agente de IA que abra este repositorio (Claude Code, Cursor, Codex, Copilot, Gemini). Se cargan solas: no hay que pegar nada en ningun chat.

## Que es este repositorio

Es el codigo base de un reto de aprendizaje de Pragma: **Exposición del catálogo de productos**.

| | |
|---|---|
| Tema | Construccion de APIs REST con Express |
| Nivel | advanced-l2 |
| Chapter | Backend |
| Especialidad | Node |
| Stack | TypeScript 5.7 / Express 4 |
| Patron arquitectonico | Arquitectura hexagonal por capas con dominio, aplicación y adaptadores de infraestructura; separación ligera de consultas y comandos, API HTTP Express y persistencia en memoria detrás de un puerto |
| Tiempo estimado | 8 horas |

## Receta del stack

Esqueleto obligatorio:

- `package.json y tsconfig.json en la raiz`
- `src/main.ts como bootstrap`
- `src/domain con entidades y puertos`
- `src/application con casos de uso`
- `src/infrastructure con repositorios y controller`
- `Express como framework (vinculante: no mezcles otro framework del mismo ecosistema)`

Trampas conocidas:

- No inventes versiones de npm. Usa rango con caret (`^5.7.2`) sobre una version que exista, o deja que el paquete la resuelva. Una version inexistente (ej. `@types/react-router-dom@6.19.0`) hace fallar `npm install` con ETARGET y el proyecto no instala.
- Los paquetes `@types/*` solo hacen falta para librerias que no traen sus propios tipos. React Router, NestJS y Prisma ya los traen: agregar `@types/` de esos rompe o sobra.
- El `tsconfig.json` es obligatorio: sin el, `tsc` no sabe que compilar.

Dependencias:

- @types/supertest 7.2.1
- express 4.22.3
- tsx 4.23.16
- @types/express 4.17.25
- @types/node 22.20.5
- typescript 5.7.3
- jest 29.7.0
- ts-jest 29.2.5
- @types/jest 29.5.14

## Tu tarea

Dejar este proyecto en estado **verificable**: que el comando de verificacion corra sin errores. Escribi los archivos en disco, en este repositorio. No generes ZIPs ni archivos adjuntos.

En orden:

1. Corre `npm install --no-audit --no-fund && npm run build` y mira que falla.
2. Completa lo que falte de la lista de abajo: manifiesto de dependencias, punto de entrada, capa de interfaz y las capas del patron declarado.
3. Arregla SOLO los errores que impiden compilar o arrancar.
4. Volve a correr `npm install --no-audit --no-fund && npm run build` hasta que pase.
5. Pará ahí.

## Regla dura: las fases son trabajo del humano

**PROHIBIDO implementar los entregables de las fases.** El valor del reto esta en que la persona los resuelva. Tu trabajo es que tenga un proyecto que arranca; el hueco pedagogico se queda como esta.

No resuelvas nada de esto:

- **Fase 1 — Definición de endpoints**: Contrato REST del catálogo documentado y respaldado por un caso de uso ejecutable de consulta de productos.
- **Fase 2 — Implementación de validaciones**: Código que implementa las validaciones definidas.
- **Fase 3 — Manejo centralizado de errores**: Código que implementa el manejo centralizado de errores.

Distincion operativa:

- **Arreglar** (si): import faltante, tipo que no existe, dependencia sin declarar, error de sintaxis, archivo referenciado que no existe.
- **No tocar** (no): logica de negocio incompleta, validaciones ausentes, secretos hardcodeados, APIs deprecadas que funcionan, concurrencia insegura, patrones mejorables. Eso es lo que la persona tiene que encontrar.

## Superficie de practica (NO completes)

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs. No toques la logica que el reto pide completar.

- [ ] `src/application/services/product-catalog.service.ts` — La pieza p1 (Modelar casos de uso de consulta y aislar el acceso al catálogo detrás de un puerto., fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/application/validators/product-request.validator.ts` — La pieza p2 (Validar y normalizar entradas no confiables antes de alcanzar los casos de uso., fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/http/routes/catalog.router.ts` — La pieza p3 (Construir endpoints Express delgados que validan, delegan y propagan errores., fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/application/mappers/api-error.mapper.ts` — La pieza p4 (Centralizar la traducción segura de fallos a un contrato público de errores., fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/http/middlewares/express-error-handler.ts` — La pieza p5 (Integrar el contrato de errores como middleware terminal de Express., fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/http/routes/product-command.router.ts` — absorbida: fuga de la pieza p4

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Definición de endpoints | Modelar casos de uso de consulta y aislar el acceso al catálogo detrás de un puerto. | `src/application/services/product-catalog.service.ts:ProductCatalogService` | El contrato identifica los endpoints, sus entradas, sus respuestas y las reglas de validación que se implementarán después.; El listado obtiene los productos exclusivamente mediante ProductRepository y conserva los metadatos de paginación.; Una consulta sin coincidencias devuelve una página vacía y un detalle inexistente produce un error de producto no encontrado. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f2 — Implementación de validaciones | Validar y normalizar entradas no confiables antes de alcanzar los casos de uso. | `src/application/validators/product-request.validator.ts:ProductRequestValidator` | La paginación omitida se normaliza a page=1 y pageSize=20, y solo se aceptan valores dentro de los límites documentados.; El router entrega al servicio únicamente datos validados y normalizados.; Toda entrada inválida se delega mediante next sin invocar el servicio de catálogo ni escribir una respuesta parcial.; Los endpoints de listado y detalle conservan respuestas exitosas y delegan los errores de negocio. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Implementación de validaciones | Construir endpoints Express delgados que validan, delegan y propagan errores. | `src/infrastructure/http/routes/catalog.router.ts:createCatalogRouter` | La paginación omitida se normaliza a page=1 y pageSize=20, y solo se aceptan valores dentro de los límites documentados.; El router entrega al servicio únicamente datos validados y normalizados.; Toda entrada inválida se delega mediante next sin invocar el servicio de catálogo ni escribir una respuesta parcial.; Los endpoints de listado y detalle conservan respuestas exitosas y delegan los errores de negocio. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f3 — Manejo centralizado de errores | Centralizar la traducción segura de fallos a un contrato público de errores. | `src/application/mappers/api-error.mapper.ts:ApiErrorMapper` | Los errores de validación, producto inexistente y fallos desconocidos se traducen de forma consistente a respuestas 400, 404 y 500.; Las respuestas públicas no exponen stacks, mensajes internos ni detalles de infraestructura.; El middleware Express es el único punto que escribe la respuesta de error de los endpoints.; Si la respuesta ya comenzó, el middleware delega el error original sin intentar escribirla nuevamente. | `src/acceptance/f3.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |
| f3 — Manejo centralizado de errores | Integrar el contrato de errores como middleware terminal de Express. | `src/infrastructure/http/middlewares/express-error-handler.ts:expressErrorHandler` | Los errores de validación, producto inexistente y fallos desconocidos se traducen de forma consistente a respuestas 400, 404 y 500.; Las respuestas públicas no exponen stacks, mensajes internos ni detalles de infraestructura.; El middleware Express es el único punto que escribe la respuesta de error de los endpoints.; Si la respuesta ya comenzó, el middleware delega el error original sin intentar escribirla nuevamente. | `src/acceptance/f3.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |

## Pruebas de aceptacion y ubicacion de la logica

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

La logica de cada pieza va en su archivo; no la muevas a otro.

## Lo que falta y tenes que completar

No se detectaron huecos: estan los archivos declarados, el boilerplate del stack y ninguna referencia quedo colgando. Igual corre el comando de verificacion — que los archivos existan no garantiza que compilen.

### Presentes (37)

- `package.json`
- `tsconfig.json`
- `src/domain/models/product.model.ts`
- `src/domain/models/product-list-query.model.ts`
- `src/domain/models/product-page.model.ts`
- `src/domain/models/product-input.model.ts`
- `src/domain/models/http-error-response.model.ts`
- `src/domain/errors/validation.error.ts`
- `src/application/services/product-catalog.service.ts`
- `src/application/validators/product-request.validator.ts`
- `src/infrastructure/http/routes/catalog.router.ts`
- `src/application/mappers/api-error.mapper.ts`
- `src/infrastructure/http/middlewares/express-error-handler.ts`
- `src/acceptance/f1.test.ts`
- `src/acceptance/f2.test.ts`
- `src/acceptance/f3.test.ts`
- `src/domain/errors/product-not-found.error.ts`
- `src/domain/errors/duplicate-product-name.error.ts`
- `src/domain/ports/catalog-service.port.ts`
- `src/domain/ports/catalog-request-validator.port.ts`
- `src/domain/ports/product-repository.port.ts`
- `src/domain/ports/product-commands.port.ts`
- `src/infrastructure/persistence/seed-products.ts`
- `src/infrastructure/persistence/in-memory-product.repository.ts`
- `src/infrastructure/http/dto/product.dto.ts`
- `src/infrastructure/http/mappers/product-response.mapper.ts`
- `src/infrastructure/http/validators/product-payload.validation.ts`
- `src/infrastructure/http/routes/product-command.router.ts`
- `src/shared/async-handler.ts`
- `src/infrastructure/http/adapters/catalog-service.adapter.ts`
- `src/domain/ports/error-mapper.port.ts`
- `src/infrastructure/http/middlewares/not-found-handler.ts`
- `src/infrastructure/http/routes/health.router.ts`
- `src/config/env.ts`
- `src/app.ts`
- `src/server.ts`
- `src/main.ts`

### Capas del patron declarado

Son las capas que la propuesta arquitectonica plantea, marcadas segun existan hoy en el repo. Orientan donde poner el codigo nuevo; no son una condicion para compilar.

- `src` (presente)
- `src/config` (presente)
- `src/domain` (presente)
- `src/domain/models` (presente)
- `src/domain/errors` (presente)
- `src/domain/ports` (presente)
- `src/application` (presente)
- `src/application/services` (presente)
- `src/application/validators` (presente)
- `src/application/mappers` (presente)
- `src/infrastructure` (presente)
- `src/infrastructure/persistence` (presente)
- `src/infrastructure/http` (presente)
- `src/infrastructure/http/dto` (presente)
- `src/infrastructure/http/mappers` (presente)
- `src/infrastructure/http/validators` (presente)
- `src/infrastructure/http/routes` (presente)
- `src/infrastructure/http/middlewares` (presente)
- `src/shared` (presente)
- `src/__tests__/unit` (ausente)
- `src/__tests__/integration` (ausente)

## Verificacion

```bash
npm install --no-audit --no-fund && npm run build
```

El comando tiene que pasar SIN implementar los archivos de la superficie de practica: solo andamiaje.

Ese comando pasando es la definicion de "terminado" para vos.

## Convenciones que tenes que respetar

- Un solo ecosistema: no declares librerias de otro lenguaje ni mezcles gestores de paquetes.
- Toda libreria que uses tiene que estar declarada en el manifiesto de dependencias.
- Todo import declarado tiene que usarse; todo tipo usado tiene que existir o venir de una dependencia declarada.
- El patron es **Arquitectura hexagonal por capas con dominio, aplicación y adaptadores de infraestructura; separación ligera de consultas y comandos, API HTTP Express y persistencia en memoria detrás de un puerto**: los contratos (interfaces, puertos) los define la capa interna y los implementa la externa, nunca al revés.
- Los archivos que crees llevan implementacion real, no stubs: sin `TODO`, sin cuerpos vacios, sin `// getters y setters`.

## Contexto del candidato

Sirve para calibrar el nivel del codigo, no para resolver las fases.

- Perfil: Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2
- Brecha que el reto ataca: Construir endpoints REST con validacion y manejo de errores (corrida e2e matriz-6)
- Mision: Exponer el catalogo de productos

---

*Generado por Challenge Generator — Pragma. `README.md` tiene el enunciado completo del reto para la persona. `PROMPT_MEJORA.md` es la variante para pegar en un chat, si se prefiere ese flujo.*
