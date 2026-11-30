import { fetchJson } from '@/shared/lib/fetchJson';
import { productListSchema } from '@perf-lab/data';

export const loadProducts = () => fetchJson('data/products.json', productListSchema);
