import { createRandom } from '../generators/random';
import type { Order, Product } from '../model/schemas';
import { categoryLabels, channelLabels, regionLabels, type CategoryId } from '../model/vocabulary';
import { histogram, mean, quantile, standardDeviation, sum } from './statistics';

export const groupDimensions = ['region', 'channel', 'category', 'brand'] as const;
export type GroupDimension = (typeof groupDimensions)[number];

export const resampleCounts = ['50', '200', '500'] as const;
export type ResampleCount = (typeof resampleCounts)[number];

export type GroupStatistics = {
  id: string;
  label: string;
  count: number;
  total: number;
  mean: number;
  median: number;
  p95: number;
  deviation: number;
  confidence: readonly [number, number];
};

export type GroupingReport = {
  groups: GroupStatistics[];
  distribution: { from: number; to: number; count: number }[];
  sampleSize: number;
  resamples: number;
};

export type GroupingRequest = { dimension: GroupDimension; resamples: number };

const DISTRIBUTION_BINS = 32;

function bootstrapInterval(values: Float64Array, resamples: number, seed: number) {
  const random = createRandom(seed);
  const means = new Float64Array(resamples);
  for (let round = 0; round < resamples; round += 1) {
    let total = 0;
    for (let draw = 0; draw < values.length; draw += 1) {
      total += values[Math.floor(random.next() * values.length)] ?? 0;
    }
    means[round] = total / values.length;
  }
  means.sort();
  return [quantile(means, 0.025), quantile(means, 0.975)] as const;
}

function labelFor(dimension: GroupDimension, key: string) {
  const dictionaries: Record<GroupDimension, Record<string, string>> = {
    region: regionLabels,
    channel: channelLabels,
    category: categoryLabels,
    brand: {},
  };
  return dictionaries[dimension][key] ?? key;
}

function keyFor(
  dimension: GroupDimension,
  order: Order,
  product: { category: CategoryId; brand: string } | undefined,
) {
  if (dimension === 'region') return order.region;
  if (dimension === 'channel') return order.channel;
  return product?.[dimension];
}

export function groupOrders(
  orders: readonly Order[],
  products: readonly Product[],
  { dimension, resamples }: GroupingRequest,
): GroupingReport {
  const productsById = new Map(products.map((product) => [product.id, product]));
  const totalsByKey = new Map<string, number[]>();

  for (const order of orders) {
    const key = keyFor(dimension, order, productsById.get(order.productId));
    if (!key) continue;
    const totals = totalsByKey.get(key);
    if (totals) totals.push(order.total);
    else totalsByKey.set(key, [order.total]);
  }

  const groups = [...totalsByKey]
    .map(([id, totals], index): GroupStatistics => {
      const sorted = Float64Array.from(totals).sort();
      return {
        id,
        label: labelFor(dimension, id),
        count: sorted.length,
        total: sum(sorted),
        mean: mean(sorted),
        median: quantile(sorted, 0.5),
        p95: quantile(sorted, 0.95),
        deviation: standardDeviation(sorted),
        confidence: bootstrapInterval(sorted, resamples, 1_000 + index),
      };
    })
    .sort((a, b) => b.total - a.total);

  const allTotals = Float64Array.from(orders, ({ total }) => total).sort();
  return {
    groups,
    distribution: histogram(allTotals, DISTRIBUTION_BINS, Math.max(1, quantile(allTotals, 0.95))),
    sampleSize: orders.length,
    resamples,
  };
}
