import { channelLabels, regionLabels, type Order } from '@perf-lab/data';

const labels: Record<'region' | 'channel', Record<string, string>> = {
  region: regionLabels,
  channel: channelLabels,
};

export function totalsBy(orders: readonly Order[], key: 'region' | 'channel') {
  const totals = new Map<string, number>();
  for (const order of orders) {
    if (order.status === 'cancelled') continue;
    totals.set(order[key], (totals.get(order[key]) ?? 0) + order.total);
  }
  return [...totals]
    .map(([id, value]) => ({ id, label: labels[key][id] ?? id, value }))
    .sort((a, b) => b.value - a.value);
}
