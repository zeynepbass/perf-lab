import { analytics } from '@/entities/order/analytics/analyticsClient';
import type { Order, OrderFilters } from '@perf-lab/data';
import { useEffect, useState } from 'react';
import { locateOrder, ORDER_PAGE_SIZE, pagesInRange } from './orderPaging';

type PageCache = { filters: OrderFilters; pages: ReadonlyMap<number, readonly Order[]> };

export function useOrderPages(filters: OrderFilters, first: number, last: number) {
  const [cache, setCache] = useState<PageCache>({ filters, pages: new Map() });
  const isCurrent = cache.filters === filters;
  const missing = pagesInRange(first, last).filter((page) => !isCurrent || !cache.pages.has(page));
  const missingKey = missing.join(',');

  useEffect(() => {
    if (missingKey === '') return;
    let active = true;
    const requested = missingKey.split(',').map(Number);
    Promise.all(
      requested.map((page) => analytics.readPage(filters, page * ORDER_PAGE_SIZE, ORDER_PAGE_SIZE)),
    ).then(
      (loaded) => {
        if (!active) return;
        setCache((current) => {
          const pages = new Map(current.filters === filters ? current.pages : []);
          requested.forEach((page, index) => pages.set(page, loaded[index] ?? []));
          return { filters, pages };
        });
      },
      () => undefined,
    );
    return () => {
      active = false;
    };
  }, [filters, missingKey]);

  return (index: number) => {
    if (!isCurrent) return undefined;
    const { page, position } = locateOrder(index);
    return cache.pages.get(page)?.[position];
  };
}
