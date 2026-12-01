import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const { total: toplam } = JSON.parse(readFileSync('coverage/coverage-summary.json', 'utf8'));
const yuzde = Math.floor(toplam.lines.pct);
const renk = yuzde >= 90 ? 'C6F432' : yuzde >= 80 ? 'yellow' : 'red';

mkdirSync('.site/rozetler', { recursive: true });
writeFileSync(
  '.site/rozetler/kapsam.json',
  JSON.stringify({ schemaVersion: 1, label: 'kapsam', message: `${yuzde}%`, color: renk }),
);
