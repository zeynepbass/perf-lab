import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const { total } = JSON.parse(readFileSync('coverage/coverage-summary.json', 'utf8'));
const percent = Math.floor(total.lines.pct);
const color = percent >= 90 ? 'C6F432' : percent >= 80 ? 'yellow' : 'red';

mkdirSync('.site/badges', { recursive: true });
writeFileSync(
  '.site/badges/coverage.json',
  JSON.stringify({ schemaVersion: 1, label: 'coverage', message: `${percent}%`, color }),
);
