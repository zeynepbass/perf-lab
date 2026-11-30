import { metrics } from './metrics.mjs';

const integer = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 0 });
const decimal = new Intl.NumberFormat('tr-TR', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});
const score = new Intl.NumberFormat('tr-TR', {
  minimumFractionDigits: 3,
  maximumFractionDigits: 3,
});

const formatters = {
  ms: (value) => `${integer.format(value)} ms`,
  kb: (value) => `${decimal.format(value)} KB`,
  count: (value) => integer.format(value),
  score: (value) => score.format(value),
};

export function formatMetric(unit, value) {
  return formatters[unit](value);
}

export function describeChange(before, after) {
  if (before === after) return 'değişmedi';
  if (before === 0) return 'arttı';
  const change = (after - before) / before;
  const percent = Math.abs(change) * 100;
  const rounded = percent > 99 && after !== 0 ? Math.floor(percent * 10) / 10 : Math.round(percent);
  if (rounded === 0) return 'değişmedi';
  return `${change < 0 ? '−' : '+'}%${String(rounded).replace('.', ',')}`;
}

export function compareResults(before, after, ids) {
  return metrics
    .filter(({ id }) => !ids || ids.includes(id))
    .map(({ id, label, unit, group }) => ({
      id,
      label,
      group,
      before: formatMetric(unit, before[id]),
      after: formatMetric(unit, after[id]),
      change: describeChange(before[id], after[id]),
    }));
}
