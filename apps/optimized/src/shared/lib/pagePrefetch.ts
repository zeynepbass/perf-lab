export type PageName = 'catalog' | 'product' | 'dashboard' | 'compute' | 'settings';

const prefetchers = new Map<PageName, () => void>();

export function registerPrefetch(page: PageName, prefetch: () => void) {
  prefetchers.set(page, prefetch);
}

function prefersReducedData() {
  return 'connection' in navigator && Object(navigator.connection).saveData === true;
}

export function prefetchPage(page: PageName) {
  if (!prefersReducedData()) prefetchers.get(page)?.();
}

export function prefetchHandlers(page: PageName) {
  const prefetch = () => prefetchPage(page);
  return { onPointerEnter: prefetch, onFocus: prefetch };
}
