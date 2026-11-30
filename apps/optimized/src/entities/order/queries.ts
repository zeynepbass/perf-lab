import type { OrderFilters } from '@perf-lab/data';
import { keepPreviousData, queryOptions } from '@tanstack/react-query';
import { analytics } from './analytics/analyticsClient';

export const ORDER_PAGE_SIZE = 100;

export const orderDatasetQuery = queryOptions({
  queryKey: ['orders', 'dataset'],
  queryFn: () => analytics.prepare(),
});

export const orderSummaryQuery = (filters: OrderFilters) =>
  queryOptions({
    queryKey: ['orders', 'summary', filters],
    queryFn: () => analytics.summarize(filters),
    placeholderData: keepPreviousData,
  });

export const orderPageQuery = (filters: OrderFilters, page: number) =>
  queryOptions({
    queryKey: ['orders', 'page', filters, page],
    queryFn: () => analytics.readPage(filters, page * ORDER_PAGE_SIZE, ORDER_PAGE_SIZE),
  });
