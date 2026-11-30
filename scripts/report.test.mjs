import { describe, expect, it } from 'vitest';
import { metrics } from '../benchmarks/metrics.mjs';
import { compareResults, describeChange, formatMetric } from '../benchmarks/report.mjs';

describe('benchmark report', () => {
  it('formats units', () => {
    expect(formatMetric('ms', 1234.4)).toBe('1.234 ms');
    expect(formatMetric('kb', 10.25)).toBe('10,3 KB');
    expect(formatMetric('score', 0.1)).toBe('0,100');
  });

  it('describes improvements, regressions and ties honestly', () => {
    expect(describeChange(200, 100)).toBe('−%50');
    expect(describeChange(100, 150)).toBe('+%50');
    expect(describeChange(0, 0)).toBe('değişmedi');
    expect(describeChange(0, 5)).toBe('arttı');
    expect(describeChange(1000, 1)).toBe('−%99,9');
    expect(describeChange(10, 0)).toBe('−%100');
  });

  it('reports interactions below the event timing floor conservatively', () => {
    const [row] = compareResults({ computeInp: 160 }, { computeInp: 0 }, ['computeInp']);
    expect(row).toMatchObject({ before: '160 ms', after: '< 16 ms', change: '−%90' });
  });

  it('keeps every metric unless narrowed', () => {
    const values = Object.fromEntries(metrics.map(({ id }) => [id, 1]));
    expect(compareResults(values, values)).toHaveLength(metrics.length);
    expect(compareResults(values, values, ['searchInp'])).toHaveLength(1);
  });
});
