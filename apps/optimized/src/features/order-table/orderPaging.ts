import { ORDER_PAGE_SIZE } from '@/entities/order/queries';

export function pagesInRange(first: number, last: number) {
  const from = Math.floor(first / ORDER_PAGE_SIZE);
  const to = Math.floor(Math.max(first, last) / ORDER_PAGE_SIZE);
  return Array.from({ length: to - from + 1 }, (_, index) => from + index);
}

export function locateOrder(index: number) {
  return { page: Math.floor(index / ORDER_PAGE_SIZE), position: index % ORDER_PAGE_SIZE };
}
