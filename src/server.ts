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