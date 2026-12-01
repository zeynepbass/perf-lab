import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ComponentType } from 'react';
import { createMemoryRouter, RouterProvider, type RouteObject } from 'react-router';
import { urunler, kesisimTaklidi, yerlesimTaklidi, agTaklidi } from './ortam';

type SinananUygulama = {
  ad: string;
  rotaAgaci: RouteObject[];
  saglayicilariOlustur: () => ComponentType<{ children: React.ReactNode }>;
};

export function uygulamaTestleriniTanimla({
  ad,
  rotaAgaci,
  saglayicilariOlustur,
}: SinananUygulama) {
  function uygulamayiAc(yol = '/') {
    const yonlendirici = createMemoryRouter(rotaAgaci, { initialEntries: [yol] });
    const Saglayicilar = saglayicilariOlustur();
    render(
      <Saglayicilar>
        <RouterProvider router={yonlendirici} />
      </Saglayicilar>,
    );
    return { yonlendirici, kullanici: userEvent.setup() };
  }

  describe(`${ad} uygulaması`, () => {
    beforeEach(() => {
      localStorage.clear();
      agTaklidi();
      yerlesimTaklidi();
      kesisimTaklidi();
    });

    afterEach(() => vi.unstubAllGlobals());

    it('ürünleri listeler ve arar', async () => {
      const { yonlendirici, kullanici } = uygulamayiAc();
      expect((await screen.findAllByRole('article')).length).toBeGreaterThan(0);
      await kullanici.type(screen.getByRole('searchbox', { name: 'Ürün ara' }), 'lazer');
      await waitFor(() => expect(yonlendirici.state.location.search).toBe('?sorgu=lazer'));
      await waitFor(() =>
        screen.getAllByRole('article').forEach((kart) => expect(kart).toHaveTextContent('Lazer')),
      );
    });

    it('kategoriyle filtreler ve boş durumdan sıfırlar', async () => {
      const { yonlendirici, kullanici } = uygulamayiAc('/?sorgu=zzzz');
      await screen.findByRole('heading', { name: 'Eşleşen ürün yok' });
      await kullanici.click(
        within(screen.getByRole('status')).getByRole('button', { name: 'Filtreleri temizle' }),
      );
      await waitFor(() => expect(screen.getAllByRole('article').length).toBeGreaterThan(0));
      const filtreler = within(screen.getByRole('complementary'));
      await kullanici.click(filtreler.getByRole('checkbox', { name: 'Lazer' }));
      await kullanici.click(filtreler.getByRole('checkbox', { name: 'Norda' }));
      await kullanici.click(filtreler.getByRole('checkbox', { name: 'Yalnızca stoktakiler' }));
      await waitFor(() =>
        expect(yonlendirici.state.location.search).toBe(
          '?kategoriler=lazer&markalar=Norda&stokta=1',
        ),
      );
    });

    it('favorileri değiştirir', async () => {
      const { kullanici } = uygulamayiAc();
      const [kart] = await screen.findAllByRole('article');
      if (!kart) throw new Error('kart bulunamadı');
      await kullanici.click(within(kart).getByRole('button'));
      expect(within(kart).getByRole('button')).toHaveAttribute('aria-pressed', 'true');
      expect(await screen.findByText('1 favori')).toBeInTheDocument();
      await kullanici.click(within(kart).getByRole('button'));
      expect(screen.queryByText('1 favori')).not.toBeInTheDocument();
    });

    it('ürün detayını ilgili ürünlerle gösterir', async () => {
      const [urun] = urunler;
      const { kullanici } = uygulamayiAc(`/urunler/${urun?.kimlik}`);
      expect(await screen.findByRole('heading', { level: 1, name: urun?.ad ?? '' })).toBeVisible();
      expect(screen.getAllByRole('article').length).toBeGreaterThan(1);
      await kullanici.click(screen.getByRole('button', { name: 'Favorilere ekle' }));
      expect(screen.getByRole('button', { name: 'Favorilerden çıkar' })).toBeInTheDocument();
    });

    it.each(['/urunler/yok', '/urunler/u-99999', '/bilinmeyen'])(
      '%s için bulunamadı gösterir',
      async (yol) => {
        uygulamayiAc(yol);
        expect(await screen.findByText('404')).toBeInTheDocument();
      },
    );

    it('siparişleri özetler ve filtreler', async () => {
      const { yonlendirici, kullanici } = uygulamayiAc('/pano');
      const tablo = await screen.findByRole('table', { name: 'Siparişler' });
      await waitFor(() => expect(within(tablo).getAllByRole('row').length).toBeGreaterThan(5));
      expect(screen.getByText('400 kayıt')).toBeInTheDocument();
      await kullanici.click(screen.getByRole('radio', { name: '30 gün' }));
      await waitFor(() => expect(yonlendirici.state.location.search).toBe('?donem=30'));
      await waitFor(() => expect(screen.queryByText('400 kayıt')).not.toBeInTheDocument());
      await kullanici.type(
        screen.getByRole('searchbox', { name: 'Sipariş ya da müşteri ara' }),
        'zzzz',
      );
      expect(await screen.findByRole('heading', { name: 'Eşleşen sipariş yok' })).toBeVisible();
    });

    it('gruplu istatistik hesaplar', async () => {
      const { kullanici } = uygulamayiAc('/hesaplama');
      expect(await screen.findByText('Henüz sonuç yok')).toBeInTheDocument();
      await kullanici.click(screen.getByRole('radio', { name: 'Kanal' }));
      await kullanici.click(screen.getByRole('radio', { name: '50' }));
      await kullanici.click(screen.getByRole('button', { name: 'Hesapla' }));
      expect(await screen.findByRole('rowheader', { name: 'Bayi' })).toBeInTheDocument();
      expect(screen.getByRole('figure')).toBeInTheDocument();
    });

    it('tercihleri uygular', async () => {
      const { kullanici } = uygulamayiAc('/ayarlar');
      await kullanici.click(await screen.findByRole('radio', { name: 'Açık' }));
      await kullanici.click(screen.getByRole('radio', { name: 'Sıkı' }));
      expect(document.documentElement.dataset).toMatchObject({
        tema: 'acik',
        yogunluk: 'sikisik',
      });
    });

    it.each(['/', '/pano', '/hesaplama', '/urunler/u-00001'])(
      '%s yüklenemezse yeniden deneme sunar',
      async (yol) => {
        agTaklidi(() => new Response(null, { status: 500 }));
        const { kullanici } = uygulamayiAc(yol);
        const yenidenDene = await screen.findByRole(
          'button',
          { name: 'Yeniden dene' },
          { timeout: 4_000 },
        );
        agTaklidi();
        await kullanici.click(yenidenDene);
        await waitFor(() => expect(screen.queryByRole('alert')).not.toBeInTheDocument(), {
          timeout: 4_000,
        });
      },
    );
  });
}
