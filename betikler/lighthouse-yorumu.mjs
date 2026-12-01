import { readFileSync } from 'node:fs';

const ISARETLEYICI = 'perf-lab-lighthouse';
const { GITHUB_REPOSITORY, GITHUB_TOKEN, PULL_REQUEST } = process.env;
const denetimler = [
  ['largest-contentful-paint', 'LCP'],
  ['total-blocking-time', 'TBT'],
  ['cumulative-layout-shift', 'CLS'],
];

const bildirge = JSON.parse(readFileSync('.lighthouseci/rapor/manifest.json', 'utf8'));
const satirlar = bildirge
  .filter(({ isRepresentativeRun }) => isRepresentativeRun)
  .map(({ url: adres, summary: ozet, jsonPath }) => {
    const rapor = JSON.parse(readFileSync(jsonPath, 'utf8'));
    const degerler = denetimler.map(([kimlik]) => rapor.audits[kimlik]?.displayValue ?? '-');
    const yol = new URL(adres).pathname.replace('/perf-lab/', '');
    const skorlar = [ozet.performance, ozet.accessibility].map((skor) => Math.round(skor * 100));
    return `| ${[yol, ...skorlar, ...degerler].join(' | ')} |`;
  });

const baslikMetni = [
  'Sayfa',
  'Performans',
  'Erişilebilirlik',
  ...denetimler.map(([, etiket]) => etiket),
];
const govde = [
  `<!-- ${ISARETLEYICI} -->`,
  '### Lighthouse',
  '',
  `| ${baslikMetni.join(' | ')} |`,
  `| ${baslikMetni.map(() => '---').join(' | ')} |`,
  ...satirlar,
].join('\n');

async function istek(yol, method = 'GET', yuk) {
  const yanit = await fetch(`https://api.github.com/repos/${GITHUB_REPOSITORY}/${yol}`, {
    method,
    headers: {
      accept: 'application/vnd.github+json',
      authorization: `Bearer ${GITHUB_TOKEN}`,
    },
    ...(yuk ? { body: JSON.stringify(yuk) } : {}),
  });
  if (!yanit.ok) throw new Error(`${method} ${yol} ${yanit.status}`);
  return yanit.json();
}

if (GITHUB_TOKEN && PULL_REQUEST) {
  const yorumlar = await istek(`issues/${PULL_REQUEST}/comments?per_page=100`);
  const mevcut = yorumlar.find((yorum) => yorum.body.includes(ISARETLEYICI));
  if (mevcut) await istek(`issues/comments/${mevcut.id}`, 'PATCH', { body: govde });
  else await istek(`issues/${PULL_REQUEST}/comments`, 'POST', { body: govde });
}

process.stdout.write(`${govde}\n`);
