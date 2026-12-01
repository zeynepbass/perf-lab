import { urunlerSorgusu } from '@/varliklar/urun/sorgular';
import { sayfayiOnGetir } from '@/ortak/yardimcilar/sayfaOnGetirme';
import { sorguIstemcisiOlustur } from '@/ortak/yardimcilar/sorguIstemcisi';
import { agTaklidi } from '../../../../testler/butunlesik/ortam';
import { sayfaOnGetirmeleriniKaydet, ilkSayfayiBaslat } from './sayfaModulleri';

beforeEach(() => agTaklidi());
afterEach(() => vi.unstubAllGlobals());

describe('sayfa modülleri', () => {
  it('gezinme niyetinde sayfa verisini ister', async () => {
    const istemci = sorguIstemcisiOlustur();
    sayfaOnGetirmeleriniKaydet(istemci);
    sayfayiOnGetir('katalog');
    sayfayiOnGetir('ayarlar');
    await vi.waitFor(() => expect(istemci.getQueryData(urunlerSorgusu.queryKey)).toHaveLength(240));
  });

  it.each([
    ['/', ['urunler']],
    ['/urunler/u-00001', ['urunler']],
    ['/pano/', ['siparisler', 'ozet']],
    ['/hesaplama', ['siparisler', 'veriKumesi']],
  ])('%s verisini çizimden önce başlatır', async (yol, queryKey) => {
    const istemci = sorguIstemcisiOlustur();
    ilkSayfayiBaslat(istemci, yol, '?bolge=ege');
    await vi.waitFor(() =>
      expect(istemci.getQueriesData({ queryKey }).some(([, veri]) => veri !== undefined)).toBe(
        true,
      ),
    );
  });

  it('bilinmeyen yolları yok sayar', () => {
    const istemci = sorguIstemcisiOlustur();
    ilkSayfayiBaslat(istemci, '/bilinmeyen', '');
    expect(istemci.getQueryCache().getAll()).toEqual([]);
  });
});
