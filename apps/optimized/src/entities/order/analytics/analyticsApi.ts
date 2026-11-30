import { totalsBy } from '@/entities/order/totalsBy';
import { fetchJson } from '@/shared/lib/fetchJson';
import {
  filterOrders,
  groupOrders,
  orderListSchema,
  productListSchema,
  REFERENCE_DATE,
  summarizeOrders,
  type GroupingReport,
  type GroupingRequest,
  type Order,
  type OrderFilters,
  type OrderSummary,
  type Product,
} from '@perf-lab/data';

export type CategoryTotal = { id: string; label: string; value: number };

export type DashboardSummary = OrderSummary & {
  regions: CategoryTotal[];
  channels: CategoryTotal[];
};

export type GroupingOutcome = { report: GroupingReport; duration: number };

export type AnalyticsApi = {
  prepare: () => Promise<number>;
  summarize: (filters: OrderFilters) => Promise<DashboardSummary>;
  readPage: (filters: OrderFilters, offset: number, limit: number) => Promise<Order[]>;
  group: (request: GroupingRequest) => Promise<GroupingOutcome>;
};

function retainSuccess<Value>(load: () => Promise<Value>) {
  let pending: Promise<Value> | null = null;
  return () => {
    pending ??= load().catch((error: unknown) => {
      pending = null;
      throw error;
    });
    return pending;
  };
}

export function createAnalyticsApi(): AnalyticsApi {
  const loadOrders = retainSuccess<Order[]>(() => fetchJson('data/orders.json', orderListSchema));
  const loadProducts = retainSuccess<Product[]>(() =>
    fetchJson('data/products.json', productListSchema),
  );
  let latestMatch: { key: string; orders: Order[] } | null = null;

  const matchOrders = async (filters: OrderFilters) => {
    const orders = await loadOrders();
    const key = JSON.stringify(filters);
    if (latestMatch?.key !== key) {
      latestMatch = { key, orders: filterOrders(orders, filters, REFERENCE_DATE) };
    }
    return latestMatch.orders;
  };

  return {
    prepare: async () => {
      const [orders] = await Promise.all([loadOrders(), loadProducts()]);
      return orders.length;
    },
    summarize: async (filters) => {
      const matches = await matchOrders(filters);
      return {
        ...summarizeOrders(matches, filters.period, REFERENCE_DATE),
        regions: totalsBy(matches, 'region'),
        channels: totalsBy(matches, 'channel'),
      };
    },
    readPage: async (filters, offset, limit) => {
      const matches = await matchOrders(filters);
      return matches.slice(offset, offset + limit);
    },
    group: async (request) => {
      const [orders, products] = await Promise.all([loadOrders(), loadProducts()]);
      const startedAt = performance.now();
      const report = groupOrders(orders, products, request);
      return { report, duration: performance.now() - startedAt };
    },
  };
}
