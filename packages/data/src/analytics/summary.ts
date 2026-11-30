import type { Order } from '../model/schemas';
import type { OrderPeriod } from '../queries/orders';

const DAY = 86_400_000;

export type OrderSummary = {
  revenue: number;
  orderCount: number;
  averageOrder: number;
  cancelRate: number;
  series: { label: string; value: number }[];
};

const bucketDays: Record<OrderPeriod, number> = { '30': 1, '90': 3, '365': 5 };

export function summarizeOrders(
  orders: readonly Order[],
  period: OrderPeriod,
  referenceDate: number,
): OrderSummary {
  const span = bucketDays[period] * DAY;
  const bucketCount = Math.ceil((Number(period) * DAY) / span);
  const start = referenceDate - bucketCount * span;
  const buckets = new Float64Array(bucketCount);
  const labelFormat = new Intl.DateTimeFormat('tr-TR', {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  });
  let revenue = 0;
  let cancelled = 0;

  for (const { status, total, placedAt } of orders) {
    if (status === 'cancelled') {
      cancelled += 1;
      continue;
    }
    revenue += total;
    const index = Math.min(bucketCount - 1, Math.max(0, Math.floor((placedAt - start) / span)));
    buckets[index] = (buckets[index] ?? 0) + total;
  }

  const billed = orders.length - cancelled;
  return {
    revenue,
    orderCount: orders.length,
    averageOrder: billed === 0 ? 0 : revenue / billed,
    cancelRate: orders.length === 0 ? 0 : cancelled / orders.length,
    series: Array.from(buckets, (value, index) => ({
      label: labelFormat.format(start + (index + 0.5) * span),
      value: Math.round(value),
    })),
  };
}
