import { fetchJson } from '@/shared/lib/fetchJson';
import { orderListSchema } from '@perf-lab/data';

export const loadOrders = () => fetchJson('data/orders.json', orderListSchema);
