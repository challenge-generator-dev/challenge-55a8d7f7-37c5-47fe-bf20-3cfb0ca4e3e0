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