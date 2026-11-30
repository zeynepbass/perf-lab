import { orderDatasetQuery, orderPageQuery, orderSummaryQuery } from '@/entities/order/queries';
import { productsQuery } from '@/entities/product/queries';
import { registerPrefetch, type PageName } from '@/shared/lib/pagePrefetch';
import { defaultOrderFilters, readOrderFilters } from '@perf-lab/data';
import type { QueryClient } from '@tanstack/react-query';

export const pageModules = {
  catalog: () => import('@/pages/catalog/CatalogPage'),
  product: () => import('@/pages/product/ProductPage'),
  dashboard: () => import('@/pages/dashboard/DashboardPage'),
  compute: () => import('@/pages/compute/ComputePage'),
  settings: () => import('@/pages/settings/SettingsPage'),
};

function pageData(client: QueryClient, search: string): Record<PageName, () => void> {
  const loadProducts = () => client.prefetchQuery(productsQuery);
  const orderFilters = search ? readOrderFilters(new URLSearchParams(search)) : defaultOrderFilters;
  return {
    catalog: loadProducts,
    product: loadProducts,
    dashboard: () => {
      client.prefetchQuery(orderSummaryQuery(orderFilters));
      client.prefetchQuery(orderPageQuery(orderFilters, 0));
    },
    compute: () => client.prefetchQuery(orderDatasetQuery),
    settings: () => undefined,
  };
}

export function registerPagePrefetches(client: QueryClient) {
  const data = pageData(client, '');
  (Object.keys(pageModules) as PageName[]).forEach((page) =>
    registerPrefetch(page, () => {
      pageModules[page]().catch(() => undefined);
      data[page]();
    }),
  );
}

function pageForPath(path: string): PageName | undefined {
  const [segment = ''] = path.split('/').filter(Boolean);
  const pages: Record<string, PageName> = {
    '': 'catalog',
    products: 'product',
    dashboard: 'dashboard',
    compute: 'compute',
    settings: 'settings',
  };
  return pages[segment];
}

export function startInitialPage(client: QueryClient, path: string, search: string) {
  const page = pageForPath(path);
  if (!page) return;
  pageModules[page]().catch(() => undefined);
  pageData(client, search)[page]();
}
