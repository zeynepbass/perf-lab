import { generateOrders, generateProducts, REFERENCE_DATE } from '../generators';
import { describeProduct, listProductSpecs } from '../model/describe';
import {
  formatCompactCurrency,
  formatCurrency,
  formatDate,
  formatInteger,
  formatPercent,
} from '../model/format';
import { categoryIds } from '../model/vocabulary';
import { groupDimensions, groupOrders } from './grouping';
import { histogram, mean, quantile, standardDeviation, sum } from './statistics';
import { summarizeOrders } from './summary';

const products = generateProducts(200);
const orders = generateOrders(products, 600);

describe('statistics', () => {
  it('computes descriptive values', () => {
    expect(sum([1, 2, 3])).toBe(6);
    expect(mean([1, 2, 3])).toBe(2);
    expect(standardDeviation([2, 4, 4, 4, 5, 5, 7, 9])).toBeCloseTo(2.138, 3);
    expect(quantile([1, 2, 3, 4], 0.5)).toBe(2.5);
  });

  it('handles empty input', () => {
    expect([mean([]), standardDeviation([1]), quantile([], 0.5)]).toEqual([0, 0, 0]);
  });

  it('clamps outliers into the last bin', () => {
    expect(histogram([1, 5, 999], 2, 10).map(({ count }) => count)).toEqual([1, 2]);
  });
});

describe('summarizeOrders', () => {
  it('balances revenue with the series', () => {
    const summary = summarizeOrders(orders, '365', REFERENCE_DATE);
    const charted = summary.series.reduce((total, { value }) => total + value, 0);
    expect(charted).toBe(summary.revenue);
    expect(summary.orderCount).toBe(600);
    expect(summary.cancelRate).toBeGreaterThan(0);
  });

  it('handles empty input', () => {
    expect(summarizeOrders([], '30', REFERENCE_DATE)).toMatchObject({
      revenue: 0,
      averageOrder: 0,
      cancelRate: 0,
    });
  });
});

describe('groupOrders', () => {
  it.each(groupDimensions)('partitions orders by %s', (dimension) => {
    const report = groupOrders(orders, products, { dimension, resamples: 20 });
    expect(report.groups.reduce((total, { count }) => total + count, 0)).toBe(600);
    expect(report.distribution.reduce((total, { count }) => total + count, 0)).toBe(600);
    for (const { mean: average, confidence } of report.groups) {
      expect(confidence[0]).toBeLessThanOrEqual(confidence[1]);
      expect(average).toBeGreaterThan(0);
    }
  });

  it('is deterministic and skips unknown products', () => {
    const request = { dimension: 'brand', resamples: 10 } as const;
    expect(groupOrders(orders, products, request)).toEqual(groupOrders(orders, products, request));
    expect(groupOrders(orders, [], request).groups).toEqual([]);
  });
});

describe('presentation', () => {
  it('formats with turkish conventions', () => {
    expect(formatCurrency(1234)).toContain('1.234');
    expect(formatInteger(1234567)).toBe('1.234.567');
    expect(formatPercent(0.052)).toBe('%5,2');
    expect(formatDate(REFERENCE_DATE)).toBe('30 Kas 2026');
    expect(formatCompactCurrency(1_500_000)).toContain('1,5');
  });

  it.each(categoryIds)('describes %s', (category) => {
    expect(listProductSpecs({ category })).toHaveLength(3);
    expect(describeProduct({ brand: 'Norda', category })).toContain('Norda');
  });
});
