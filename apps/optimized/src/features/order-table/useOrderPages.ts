import { orderPageQuery } from '@/entities/order/queries';
import type { OrderFilters } from '@perf-lab/data';
import { useQueries } from '@tanstack/react-query';
import { locateOrder, pagesInRange } from './orderPaging';

export function useOrderPages(filters: OrderFilters, first: number, last: number) {
  const pages = pagesInRange(first, last);
  const results = useQueries({ queries: pages.map((page) => orderPageQuery(filters, page)) });

  return (index: number) => {
    const { page, position } = locateOrder(index);
    return results[pages.indexOf(page)]?.data?.[position];
  };
}
