import { productsQuery } from '@/entities/product/queries';
import { prefetchPage } from '@/shared/lib/pagePrefetch';
import { createQueryClient } from '@/shared/lib/queryClient';
import { stubNetwork } from '../../../../tests/integration/environment';
import { registerPagePrefetches, startInitialPage } from './pageModules';

beforeEach(() => stubNetwork());
afterEach(() => vi.unstubAllGlobals());

describe('page modules', () => {
  it('fetches page data on navigation intent', async () => {
    const client = createQueryClient();
    registerPagePrefetches(client);
    prefetchPage('catalog');
    prefetchPage('settings');
    await vi.waitFor(() => expect(client.getQueryData(productsQuery.queryKey)).toHaveLength(240));
  });

  it.each([
    ['/', ['products']],
    ['/products/p-00001', ['products']],
    ['/dashboard/', ['orders', 'summary']],
    ['/compute', ['orders', 'dataset']],
  ])('starts the data of %s before rendering', async (path, queryKey) => {
    const client = createQueryClient();
    startInitialPage(client, path, '?region=ege');
    await vi.waitFor(() =>
      expect(client.getQueriesData({ queryKey }).some(([, data]) => data !== undefined)).toBe(true),
    );
  });

  it('ignores unknown paths', () => {
    const client = createQueryClient();
    startInitialPage(client, '/bilinmeyen', '');
    expect(client.getQueryCache().getAll()).toEqual([]);
  });
});
