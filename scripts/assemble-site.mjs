import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const output = join(root, '.site');
const apps = ['naive', 'optimized'];
const staticRoutes = ['dashboard', 'compute', 'settings'];

rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });
cpSync(join(root, 'site'), output, { recursive: true });

apps.forEach((app) => {
  const dist = join(root, 'apps', app, 'dist');
  if (!existsSync(dist)) return;
  const target = join(output, app);
  cpSync(dist, target, { recursive: true });
  rmSync(join(target, '.vite'), { recursive: true, force: true });
  const shell = readFileSync(join(dist, 'index.html'));
  staticRoutes.forEach((route) => {
    mkdirSync(join(target, route), { recursive: true });
    writeFileSync(join(target, route, 'index.html'), shell);
  });
});

writeFileSync(join(output, '.nojekyll'), '');
