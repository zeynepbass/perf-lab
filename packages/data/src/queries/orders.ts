import { z } from 'zod';
import type { Order } from '../model/schemas';
import { channels, orderStatuses, regions } from '../model/vocabulary';
import { normalizeText } from './normalize';

const DAY = 86_400_000;

export const orderPeriods = ['30', '90', '365'] as const;
export type OrderPeriod = (typeof orderPeriods)[number];

export const orderFiltersSchema = z.object({
  query: z.string().max(80).catch(''),
  period: z.enum(orderPeriods).catch('365'),
  region: z.enum(['all', ...regions]).catch('all'),
  channel: z.enum(['all', ...channels]).catch('all'),
  status: z.enum(['all', ...orderStatuses]).catch('all'),
});

export type OrderFilters = z.infer<typeof orderFiltersSchema>;

export const defaultOrderFilters: OrderFilters = orderFiltersSchema.parse({});

export function readOrderFilters(params: URLSearchParams): OrderFilters {
  return orderFiltersSchema.parse(Object.fromEntries(params));
}

export function writeOrderFilters(filters: OrderFilters): URLSearchParams {
  const defaults = Object.entries(defaultOrderFilters);
  return new URLSearchParams(
    Object.entries(filters).filter(
      ([key, value]) => !defaults.some(([name, initial]) => name === key && initial === value),
    ),
  );
}

export function filterOrders(
  orders: readonly Order[],
  filters: OrderFilters,
  referenceDate: number,
): Order[] {
  const threshold = referenceDate - Number(filters.period) * DAY;
  const query = normalizeText(filters.query.trim());
  return orders.filter(
    (order) =>
      order.placedAt >= threshold &&
      (filters.region === 'all' || order.region === filters.region) &&
      (filters.channel === 'all' || order.channel === filters.channel) &&
      (filters.status === 'all' || order.status === filters.status) &&
      (query === '' || normalizeText(`${order.id} ${order.customer}`).includes(query)),
  );
}
