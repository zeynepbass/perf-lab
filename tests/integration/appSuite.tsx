import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ComponentType } from 'react';
import { createMemoryRouter, RouterProvider, type RouteObject } from 'react-router';
import { products, stubIntersections, stubLayout, stubNetwork } from './environment';

type AppUnderTest = {
  name: string;
  routeTree: RouteObject[];
  createProviders: () => ComponentType<{ children: React.ReactNode }>;
};

export function defineAppSuite({ name, routeTree, createProviders }: AppUnderTest) {
  function openApp(path = '/') {
    const router = createMemoryRouter(routeTree, { initialEntries: [path] });
    const Providers = createProviders();
    render(
      <Providers>
        <RouterProvider router={router} />
      </Providers>,
    );
    return { router, user: userEvent.setup() };
  }

  describe(`${name} application`, () => {
    beforeEach(() => {
      localStorage.clear();
      stubNetwork();
      stubLayout();
      stubIntersections();
    });

    afterEach(() => vi.unstubAllGlobals());

    it('lists and searches products', async () => {
      const { router, user } = openApp();
      expect((await screen.findAllByRole('article')).length).toBeGreaterThan(0);
      await user.type(screen.getByRole('searchbox', { name: 'Ürün ara' }), 'lazer');
      await waitFor(() => expect(router.state.location.search).toBe('?query=lazer'));
      await waitFor(() =>
        screen.getAllByRole('article').forEach((card) => expect(card).toHaveTextContent('Lazer')),
      );
    });

    it('filters by category and resets from the empty state', async () => {
      const { router, user } = openApp('/?query=zzzz');
      await screen.findByRole('heading', { name: 'Eşleşen ürün yok' });
      await user.click(
        within(screen.getByRole('status')).getByRole('button', { name: 'Filtreleri temizle' }),
      );
      await waitFor(() => expect(screen.getAllByRole('article').length).toBeGreaterThan(0));
      const filters = within(screen.getByRole('complementary'));
      await user.click(filters.getByRole('checkbox', { name: 'Lazer' }));
      await user.click(filters.getByRole('checkbox', { name: 'Norda' }));
      await user.click(filters.getByRole('checkbox', { name: 'Yalnızca stoktakiler' }));
      await waitFor(() =>
        expect(router.state.location.search).toBe('?categories=laser&brands=Norda&inStock=1'),
      );
    });

    it('toggles favorites', async () => {
      const { user } = openApp();
      const [card] = await screen.findAllByRole('article');
      if (!card) throw new Error('missing card');
      await user.click(within(card).getByRole('button'));
      expect(within(card).getByRole('button')).toHaveAttribute('aria-pressed', 'true');
      expect(await screen.findByText('1 favori')).toBeInTheDocument();
      await user.click(within(card).getByRole('button'));
      expect(screen.queryByText('1 favori')).not.toBeInTheDocument();
    });

    it('shows product detail with related products', async () => {
      const [product] = products;
      const { user } = openApp(`/products/${product?.id}`);
      expect(
        await screen.findByRole('heading', { level: 1, name: product?.name ?? '' }),
      ).toBeVisible();
      expect(screen.getAllByRole('article').length).toBeGreaterThan(1);
      await user.click(screen.getByRole('button', { name: 'Favorilere ekle' }));
      expect(screen.getByRole('button', { name: 'Favorilerden çıkar' })).toBeInTheDocument();
    });

    it.each(['/products/yok', '/products/p-99999', '/bilinmeyen'])(
      'shows not found for %s',
      async (path) => {
        openApp(path);
        expect(await screen.findByText('404')).toBeInTheDocument();
      },
    );

    it('summarizes and filters orders', async () => {
      const { router, user } = openApp('/dashboard');
      const table = await screen.findByRole('table', { name: 'Siparişler' });
      await waitFor(() => expect(within(table).getAllByRole('row').length).toBeGreaterThan(5));
      expect(screen.getByText('400 kayıt')).toBeInTheDocument();
      await user.click(screen.getByRole('radio', { name: '30 gün' }));
      await waitFor(() => expect(router.state.location.search).toBe('?period=30'));
      await waitFor(() => expect(screen.queryByText('400 kayıt')).not.toBeInTheDocument());
      await user.type(screen.getByRole('searchbox', { name: 'Sipariş ya da müşteri ara' }), 'zzzz');
      expect(await screen.findByRole('heading', { name: 'Eşleşen sipariş yok' })).toBeVisible();
    });

    it('computes grouped statistics', async () => {
      const { user } = openApp('/compute');
      expect(await screen.findByText('Henüz sonuç yok')).toBeInTheDocument();
      await user.click(screen.getByRole('radio', { name: 'Kanal' }));
      await user.click(screen.getByRole('radio', { name: '50' }));
      await user.click(screen.getByRole('button', { name: 'Hesapla' }));
      expect(await screen.findByRole('rowheader', { name: 'Bayi' })).toBeInTheDocument();
      expect(screen.getByRole('figure')).toBeInTheDocument();
    });

    it('applies preferences', async () => {
      const { user } = openApp('/settings');
      await user.click(await screen.findByRole('radio', { name: 'Açık' }));
      await user.click(screen.getByRole('radio', { name: 'Sıkı' }));
      expect(document.documentElement.dataset).toMatchObject({
        theme: 'light',
        density: 'compact',
      });
    });

    it.each(['/', '/dashboard', '/compute', '/products/p-00001'])(
      'offers a retry when %s cannot load',
      async (path) => {
        stubNetwork(() => new Response(null, { status: 500 }));
        const { user } = openApp(path);
        await user.click(
          await screen.findByRole('button', { name: 'Yeniden dene' }, { timeout: 4_000 }),
        );
        stubNetwork();
        const [retry] = await screen.findAllByRole(
          'button',
          { name: 'Yeniden dene' },
          { timeout: 4_000 },
        );
        if (retry) await user.click(retry);
        await waitFor(() => expect(screen.queryByRole('alert')).not.toBeInTheDocument(), {
          timeout: 4_000,
        });
      },
    );
  });
}
