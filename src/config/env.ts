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