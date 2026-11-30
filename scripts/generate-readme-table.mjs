import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { compareResults } from '../benchmarks/report.mjs';
import { techniques } from '../benchmarks/techniques.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const resultsFolder = join(root, 'benchmarks/results');
const BASELINE = '00-baseline';

function readReport(name) {
  const path = join(resultsFolder, `${name}.json`);
  return existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : null;
}

function markdownTable(headings, rows) {
  const align = headings.map((_, index) => (index === 0 ? ':--' : '--:'));
  return [headings, align, ...rows].map((cells) => `| ${cells.join(' | ')} |`).join('\n');
}

function replaceRegion(path, region, content) {
  if (!existsSync(path)) return;
  const start = `<!-- ${region}:start -->`;
  const end = `<!-- ${region}:end -->`;
  const text = readFileSync(path, 'utf8');
  const from = text.indexOf(start);
  const to = text.indexOf(end);
  if (from === -1 || to === -1) return;
  writeFileSync(path, `${text.slice(0, from + start.length)}\n\n${content}\n\n${text.slice(to)}`);
}

function describeEnvironment({ environment, measuredAt }) {
  const date = measuredAt.slice(0, 10);
  const { runs, browser, processor, cpuSlowdown, downloadMbps, latency } = environment;
  return `${date}, ${browser}, ${processor}, ${cpuSlowdown}x CPU yavaşlatma, ${downloadMbps} Mbps / ${latency} ms ağ, ${runs} koşunun medyanı.`;
}

function writeOverview() {
  const report = readReport('latest');
  if (!report) return;
  const rows = compareResults(report.results.naive, report.results.optimized).map(
    ({ label, before, after, change }) => [label, before, after, change],
  );
  const table = markdownTable(['Metrik', 'Naive', 'Optimized', 'İyileşme'], rows);
  replaceRegion(
    join(root, 'README.md'),
    'results',
    `${table}\n\n<sub>${describeEnvironment(report)}</sub>`,
  );
}

function renderTechnique({ id, metrics }, previousId) {
  const before = readReport(`techniques/${previousId}`);
  const after = readReport(`techniques/${id}`);
  if (!before || !after) return null;
  const rows = compareResults(before.results.optimized, after.results.optimized, metrics).map(
    ({ label, before: from, after: to, change }) => [label, from, to, change],
  );
  return `${markdownTable(['Metrik', 'Önce', 'Sonra', 'Fark'], rows)}\n\n<sub>${describeEnvironment(after)}</sub>`;
}

function writeTechniques() {
  techniques.forEach((technique, index) => {
    const content = renderTechnique(technique, techniques[index - 1]?.id ?? BASELINE);
    if (!content) return;
    replaceRegion(join(root, 'docs/techniques', `${technique.id}.md`), 'measurement', content);
    replaceRegion(join(root, 'README.md'), technique.id, content);
  });
}

writeOverview();
writeTechniques();
