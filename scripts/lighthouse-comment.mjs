import { readFileSync } from 'node:fs';

const MARKER = 'perf-lab-lighthouse';
const { GITHUB_REPOSITORY, GITHUB_TOKEN, PULL_REQUEST } = process.env;
const audits = [
  ['largest-contentful-paint', 'LCP'],
  ['total-blocking-time', 'TBT'],
  ['cumulative-layout-shift', 'CLS'],
];

const manifest = JSON.parse(readFileSync('.lighthouseci/report/manifest.json', 'utf8'));
const rows = manifest
  .filter(({ isRepresentativeRun }) => isRepresentativeRun)
  .map(({ url, summary, jsonPath }) => {
    const report = JSON.parse(readFileSync(jsonPath, 'utf8'));
    const values = audits.map(([id]) => report.audits[id]?.displayValue ?? '-');
    const path = new URL(url).pathname.replace('/perf-lab/', '');
    const scores = [summary.performance, summary.accessibility].map((score) =>
      Math.round(score * 100),
    );
    return `| ${[path, ...scores, ...values].join(' | ')} |`;
  });

const heading = ['Sayfa', 'Performans', 'Erişilebilirlik', ...audits.map(([, label]) => label)];
const body = [
  `<!-- ${MARKER} -->`,
  '### Lighthouse',
  '',
  `| ${heading.join(' | ')} |`,
  `| ${heading.map(() => '---').join(' | ')} |`,
  ...rows,
].join('\n');

async function request(path, method = 'GET', payload) {
  const response = await fetch(`https://api.github.com/repos/${GITHUB_REPOSITORY}/${path}`, {
    method,
    headers: {
      accept: 'application/vnd.github+json',
      authorization: `Bearer ${GITHUB_TOKEN}`,
    },
    ...(payload ? { body: JSON.stringify(payload) } : {}),
  });
  if (!response.ok) throw new Error(`${method} ${path} ${response.status}`);
  return response.json();
}

if (GITHUB_TOKEN && PULL_REQUEST) {
  const comments = await request(`issues/${PULL_REQUEST}/comments?per_page=100`);
  const existing = comments.find((comment) => comment.body.includes(MARKER));
  if (existing) await request(`issues/comments/${existing.id}`, 'PATCH', { body });
  else await request(`issues/${PULL_REQUEST}/comments`, 'POST', { body });
}

process.stdout.write(`${body}\n`);
