import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, relative, resolve, sep } from 'node:path';

const MIME_TYPES = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8'
};

function isWithinRoot(rootDir, targetPath) {
  const relPath = relative(rootDir, targetPath);
  return relPath === '' || (!relPath.startsWith('..') && !relPath.startsWith(`..${sep}`));
}

export async function startStaticServer({
  rootDir = process.cwd(),
  host = '127.0.0.1',
  port = 4173
} = {}) {
  const resolvedRoot = resolve(rootDir);

  const server = createServer(async (req, res) => {
    try {
      const requestUrl = new URL(req.url ?? '/', `http://${host}:${port}`);
      const pathname = requestUrl.pathname === '/' ? '/index.html' : requestUrl.pathname;
      const resolvedPath = resolve(join(resolvedRoot, pathname.replace(/^\//, '')));

      if (!isWithinRoot(resolvedRoot, resolvedPath)) {
        res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Forbidden');
        return;
      }

      const file = await readFile(resolvedPath);
      const contentType = MIME_TYPES[extname(resolvedPath)] ?? 'application/octet-stream';
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(file);
    } catch (error) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
    }
  });

  await new Promise((resolvePromise, rejectPromise) => {
    server.once('error', rejectPromise);
    server.listen(port, host, () => {
      server.off('error', rejectPromise);
      resolvePromise();
    });
  });

  return {
    host,
    port,
    rootDir: resolvedRoot,
    close: () => new Promise((resolvePromise, rejectPromise) => {
      server.close(error => (error ? rejectPromise(error) : resolvePromise()));
    })
  };
}
