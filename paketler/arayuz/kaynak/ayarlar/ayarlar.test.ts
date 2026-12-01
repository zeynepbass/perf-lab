import { derinBaglantiyiGeriYukle } from '../yardimcilar/derinBaglantiyiGeriYukle';
import { varsayilanAyarlar, ayarlariOku, ayarlariSakla } from './ayarlar';

beforeEach(() => localStorage.clear());

describe('ayarlar', () => {
  it('tercihleri saklar, uygular ve geri yükler', () => {
    ayarlariSakla({ tema: 'acik', yogunluk: 'sikisik' });
    expect(document.documentElement.dataset).toMatchObject({ tema: 'acik', yogunluk: 'sikisik' });
    expect(ayarlariOku()).toEqual({ tema: 'acik', yogunluk: 'sikisik' });
  });

  it.each(['null', '{bozuk', '{"tema":"neon","yogunluk":1}'])(
    '%s için varsayılana düşer',
    (saklanan) => {
      localStorage.setItem('perf-lab:ayarlar', saklanan);
      expect(ayarlariOku()).toEqual(varsayilanAyarlar);
    },
  );

  it('engellenmiş depolamaya dayanır', () => {
    const engellendi = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('engellendi');
    });
    expect(() => ayarlariSakla(varsayilanAyarlar)).not.toThrow();
    engellendi.mockRestore();
  });
});

describe('derinBaglantiyiGeriYukle', () => {
  it('adresi istenen rotayla değiştirir', () => {
    window.history.replaceState(null, '', '/uygulama/?yonlendir=%2Furunler%2Fu-00001%3Ftab%3D1');
    derinBaglantiyiGeriYukle('/uygulama/');
    expect(window.location.pathname + window.location.search).toBe(
      '/uygulama/urunler/u-00001?tab=1',
    );
  });

  it('dış hedefleri yok sayar', () => {
    window.history.replaceState(null, '', '/uygulama/?yonlendir=%2F%2Fkotu.example');
    derinBaglantiyiGeriYukle('/uygulama/');
    expect(window.location.pathname).toBe('/uygulama/');
  });
});
