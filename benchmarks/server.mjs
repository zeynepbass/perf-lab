import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const SITE_ROOT = fileURLToPath(new URL('../.site', import.meta.url));
const MOUNT = '/perf-lab';

const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
};
const compressible = new Set(['.html', '.js', '.css', '.json', '.svg', '.ttf']);
const compressedFiles = new Map();

function compressedContent(path) {
  const modified = statSync(path).mtimeMs;
  const cached = compressedFiles.get(path);
  if (cached?.modified === modified) return cached.content;
  const content = gzipSync(readFileSync(path));
  compressedFiles.set(path, { modified, content });
  return content;
}

function resolveFile(pathname) {
  if (!pathname.startsWith(`${MOUNT}/`)) return null;
  const path = join(SITE_ROOT, normalize(decodeURIComponent(pathname.slice(MOUNT.length))));
  if (!path.startsWith(SITE_ROOT) || !existsSync(path)) return null;
  if (!statSync(path).isDirectory()) return path;
  const index = join(path, 'index.html');
  return existsSync(index) ? index : null;
}

function respond(request, response) {
  const { pathname } = new URL(request.url ?? '/', 'http://localhost');
  if (pathname === '/') {
    response.writeHead(302, { location: `${MOUNT}/` }).end();
    return;
  }
  const match = resolveFile(pathname);
  const path = match ?? join(SITE_ROOT, '404.html');
  const extension = extname(path);
  const headers = {
    'content-type': contentTypes[extension] ?? 'application/octet-stream',
    'cache-control': 'max-age=600',
  };
  const status = match ? 200 : 404;
  if (compressible.has(extension) && request.headers['accept-encoding']?.includes('gzip')) {
    const content = compressedContent(path);
    response.writeHead(status, {
      ...headers,
      'content-encoding': 'gzip',
      'content-length': content.length,
    });
    response.end(content);
    return;
  }
  response.writeHead(status, { ...headers, 'content-length': statSync(path).size });
  createReadStream(path).pipe(response);
}

export function startServer(port = 4173) {
  const server = createServer(respond);
  return new Promise((resolve) => {
    server.listen(port, '127.0.0.1', () =>
      resolve({
        origin: `http://127.0.0.1:${server.address().port}${MOUNT}`,
        close: () => new Promise((done) => server.close(done)),
      }),
    );
  });
}
