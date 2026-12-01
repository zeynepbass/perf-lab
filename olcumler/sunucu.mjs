import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const SITE_KOKU = fileURLToPath(new URL('../.site', import.meta.url));
const KOK_YOL = '/perf-lab';

const icerikTurleri = {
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
const sikistirilabilir = new Set(['.html', '.js', '.css', '.json', '.svg', '.ttf']);
const sikistirilmisDosyalar = new Map();

function sikistirilmisIcerik(yol) {
  const degistirilme = statSync(yol).mtimeMs;
  const onbellekteki = sikistirilmisDosyalar.get(yol);
  if (onbellekteki?.degistirilme === degistirilme) return onbellekteki.icerik;
  const icerik = gzipSync(readFileSync(yol));
  sikistirilmisDosyalar.set(yol, { degistirilme, icerik });
  return icerik;
}

function dosyayiCoz(pathname) {
  if (!pathname.startsWith(`${KOK_YOL}/`)) return null;
  const yol = join(SITE_KOKU, normalize(decodeURIComponent(pathname.slice(KOK_YOL.length))));
  if (!yol.startsWith(SITE_KOKU) || !existsSync(yol)) return null;
  if (!statSync(yol).isDirectory()) return yol;
  const dizin = join(yol, 'index.html');
  return existsSync(dizin) ? dizin : null;
}

function yanitla(istek, yanit) {
  const { pathname } = new URL(istek.url ?? '/', 'http://localhost');
  if (pathname === '/') {
    yanit.writeHead(302, { location: `${KOK_YOL}/` }).end();
    return;
  }
  const eslesme = dosyayiCoz(pathname);
  const yol = eslesme ?? join(SITE_KOKU, '404.html');
  const uzanti = extname(yol);
  const basliklar = {
    'content-type': icerikTurleri[uzanti] ?? 'application/octet-stream',
    'cache-control': 'max-age=600',
  };
  const durum = eslesme ? 200 : 404;
  if (sikistirilabilir.has(uzanti) && istek.headers['accept-encoding']?.includes('gzip')) {
    const icerik = sikistirilmisIcerik(yol);
    yanit.writeHead(durum, {
      ...basliklar,
      'content-encoding': 'gzip',
      'content-length': icerik.length,
    });
    yanit.end(icerik);
    return;
  }
  yanit.writeHead(durum, { ...basliklar, 'content-length': statSync(yol).size });
  createReadStream(yol).pipe(yanit);
}

export function sunucuyuBaslat(kapi = 4173) {
  const sunucu = createServer(yanitla);
  return new Promise((coz) => {
    sunucu.listen(kapi, '127.0.0.1', () =>
      coz({
        koken: `http://127.0.0.1:${sunucu.address().port}${KOK_YOL}`,
        kapat: () => new Promise((bitti) => sunucu.close(bitti)),
      }),
    );
  });
}
