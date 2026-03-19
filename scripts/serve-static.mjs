import { startStaticServer } from './static-server.mjs';

const host = process.env.HOST || '127.0.0.1';
const port = Number(process.env.PORT || 4173);
const rootDir = process.cwd();

const server = await startStaticServer({ host, port, rootDir });
console.log(`Static preview available at http://${server.host}:${server.port}/index.html`);

const shutdown = async signal => {
  console.log(`\nReceived ${signal}, shutting down preview server...`);
  await server.close();
  process.exit(0);
};

process.on('SIGINT', () => void shutdown('SIGINT'));
process.on('SIGTERM', () => void shutdown('SIGTERM'));
