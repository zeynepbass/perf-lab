import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { compareResults } from '../benchmarks/report.mjs';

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

function renderResults() {
  const path = join(root, 'benchmarks/results/latest.json');
  if (!existsSync(path)) return '<p>Henüz ölçüm alınmadı.</p>';
  const { results } = JSON.parse(readFileSync(path, 'utf8'));
  const rows = compareResults(results.naive, results.optimized)
    .map(
      ({ label, before, after, change }) =>
        `<tr><th scope="row">${label}</th><td class="value-naive">${before}</td><td class="value-optimized">${after}</td><td>${change}</td></tr>`,
    )
    .join('');
  return `<div class="scroll" role="region" aria-labelledby="results-heading" tabindex="0"><table><thead><tr><th scope="col">Metrik</th><th scope="col">Naive</th><th scope="col">Optimized</th><th scope="col">Fark</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}

const landing = join(output, 'index.html');
writeFileSync(landing, readFileSync(landing, 'utf8').replace('{{results}}', renderResults()));

const storybook = join(root, 'packages/ui/storybook-static');
if (existsSync(storybook)) cpSync(storybook, join(output, 'storybook'), { recursive: true });

writeFileSync(join(output, '.nojekyll'), '');
