import { chromium } from '@playwright/test';
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { cpus } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { gzipSync } from 'node:zlib';
import { conditions, scenarios } from './scenarios.mjs';
import { startServer } from './server.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const { values: options } = parseArgs({
  options: {
    app: { type: 'string', default: 'both' },
    runs: { type: 'string', default: '3' },
    label: { type: 'string' },
  },
});

const runs = Number(options.runs);
const apps = options.app === 'both' ? ['naive', 'optimized'] : [options.app];

function listFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? listFiles(path) : [path];
  });
}

function totalJavaScript(app) {
  const bytes = listFiles(join(root, 'apps', app, 'dist/assets'))
    .filter((path) => path.endsWith('.js'))
    .reduce((total, path) => total + gzipSync(readFileSync(path)).length, 0);
  return bytes / 1024;
}

function median(values) {
  const sorted = values.toSorted((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 1 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
}

const round = (value) => Math.round(value * 1_000) / 1_000;

async function measureApp(browser, origin, app) {
  const samples = [];
  for (let run = 0; run < runs; run += 1) {
    const sample = {};
    for (const scenario of scenarios) {
      Object.assign(sample, await scenario(browser, `${origin}/${app}/`));
    }
    samples.push(sample);
    process.stdout.write(`${app} ${run + 1}/${runs}\n`);
  }
  const medians = Object.fromEntries(
    Object.keys(samples[0]).map((id) => [id, round(median(samples.map((sample) => sample[id])))]),
  );
  return { ...medians, totalJs: round(totalJavaScript(app)) };
}

const server = await startServer(0);
const browser = await chromium.launch();

const results = {};
for (const app of apps) results[app] = await measureApp(browser, server.origin, app);

const report = {
  measuredAt: new Date().toISOString(),
  environment: {
    ...conditions,
    runs,
    browser: `Chromium ${browser.version()}`,
    processor: cpus()[0]?.model ?? 'unknown',
  },
  results,
};

await browser.close();
await server.close();

const target = join(
  root,
  'benchmarks/results',
  options.label ? `techniques/${options.label}.json` : 'latest.json',
);
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, `${JSON.stringify(report, null, 2)}\n`);
process.stdout.write(`${target}\n`);
