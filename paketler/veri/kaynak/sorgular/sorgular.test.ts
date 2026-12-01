import { siparisUret, urunUret, BASVURU_TARIHI } from '../ureticiler';
import {
  katalogSiralamalari,
  kategoriyeGoreSay,
  urunDiziniOlustur,
  varsayilanKatalogFiltreleri,
  urunleriFiltrele,
  ilgiliUrunleriBul,
  katalogFiltreleriniOku,
  urunDizinindeAra,
  urunleriSirala,
  katalogFiltreleriniYaz,
  type KatalogFiltreleri,
} from './katalog';
import { metniSadelestir } from './sadelestir';
import {
  varsayilanSiparisFiltreleri,
  siparisleriFiltrele,
  siparisFiltreleriniOku,
  siparisFiltreleriniYaz,
} from './siparisler';

const urunler = urunUret(400);
const siparisler = siparisUret(urunler, 800);
const filtrelerle = (yama: Partial<KatalogFiltreleri>) => ({
  ...varsayilanKatalogFiltreleri,
  ...yama,
});

describe('metniSadelestir', () => {
  it('Türkçe karakterleri sadeleştirir', () => {
    expect(metniSadelestir('ISI ÖLÇÜM Şığ')).toBe('isi olcum sig');
  });
});

describe('katalog filtreleri', () => {
  it('varsayılan olarak her şeyi döndürür', () => {
    expect(urunleriFiltrele(urunler, varsayilanKatalogFiltreleri)).toHaveLength(400);
  });

  it('adları aksansız eşler', () => {
    const eslesmeler = urunleriFiltrele(urunler, filtrelerle({ sorgu: 'SANTRIFUJ' }));
    expect(eslesmeler.length).toBeGreaterThan(0);
    expect(eslesmeler.every(({ kategori }) => kategori === 'santrifuj')).toBe(true);
  });

  it('kategori, marka, fiyat ve stok filtrelerini birleştirir', () => {
    const filtreler = filtrelerle({
      kategoriler: ['algilayici', 'lazer'],
      markalar: ['Norda'],
      enDusukFiyat: 500,
      enYuksekFiyat: 20_000,
      stokta: true,
    });
    const eslesmeler = urunleriFiltrele(urunler, filtreler);
    expect(
      eslesmeler.every(
        (urun) =>
          ['algilayici', 'lazer'].includes(urun.kategori) &&
          urun.marka === 'Norda' &&
          urun.fiyat >= 500 &&
          urun.fiyat <= 20_000 &&
          urun.stok > 0,
      ),
    ).toBe(true);
  });

  it('indeks üzerinden aynı sonucu verir', () => {
    const filtreler = filtrelerle({ sorgu: 'nova', stokta: true });
    expect(urunDizinindeAra(urunDiziniOlustur(urunler), filtreler)).toEqual(
      urunleriFiltrele(urunler, filtreler),
    );
  });

  it('adres üzerinden gidip gelir', () => {
    const filtreler = filtrelerle({
      sorgu: 'nova',
      kategoriler: ['lazer'],
      markalar: ['Helio'],
      enDusukFiyat: 100,
      enYuksekFiyat: 900,
      stokta: true,
      siralama: 'puan',
    });
    expect(katalogFiltreleriniOku(katalogFiltreleriniYaz(filtreler))).toEqual(filtreler);
    expect(katalogFiltreleriniYaz(varsayilanKatalogFiltreleri).toString()).toBe('');
  });

  it('bozuk adreslere dayanır', () => {
    const parametreler = new URLSearchParams(
      'kategoriler=yok&enDusukFiyat=abc&siralama=hack&stokta=yes',
    );
    expect(katalogFiltreleriniOku(parametreler)).toEqual(varsayilanKatalogFiltreleri);
  });

  it.each(katalogSiralamalari)('diziyi değiştirmeden %s ile sıralar', (siralama) => {
    const oncesi = [...urunler];
    const sirali = urunleriSirala(urunler, siralama);
    expect(urunler).toEqual(oncesi);
    expect(sirali).toHaveLength(urunler.length);
  });

  it('fiyatları artan dizer', () => {
    const fiyatlar = urunleriSirala(urunler, 'fiyat-artan').map(({ fiyat }) => fiyat);
    expect(fiyatlar).toEqual([...fiyatlar].sort((a, b) => a - b));
  });

  it('kategorileri sayar ve ilgili ürünleri bulur', () => {
    const adetler = kategoriyeGoreSay(urunler);
    expect(Object.values(adetler).reduce((toplam, adet) => toplam + adet, 0)).toBe(400);
    const [hedef] = urunler;
    if (!hedef) throw new Error('örnek veri eksik');
    const ilgili = ilgiliUrunleriBul(urunler, hedef, 4);
    expect(ilgili).toHaveLength(4);
    expect(
      ilgili.every(
        ({ kimlik, kategori }) => kimlik !== hedef.kimlik && kategori === hedef.kategori,
      ),
    ).toBe(true);
  });
});

describe('sipariş filtreleri', () => {
  it('dönemle sınırlar', () => {
    const yakin = siparisleriFiltrele(
      siparisler,
      { ...varsayilanSiparisFiltreleri, donem: '30' },
      BASVURU_TARIHI,
    );
    expect(yakin.length).toBeGreaterThan(0);
    expect(yakin.length).toBeLessThan(siparisler.length);
  });

  it('boyut filtrelerini metinle birleştirir', () => {
    const eslesmeler = siparisleriFiltrele(
      siparisler,
      {
        ...varsayilanSiparisFiltreleri,
        bolge: 'ege',
        kanal: 'web',
        durum: 'teslim',
        sorgu: 'cinar',
      },
      BASVURU_TARIHI,
    );
    expect(
      eslesmeler.every(
        ({ bolge, kanal, durum: durum, musteri }) =>
          bolge === 'ege' && kanal === 'web' && durum === 'teslim' && musteri.startsWith('Çınar'),
      ),
    ).toBe(true);
  });

  it('adres üzerinden gidip gelir', () => {
    const filtreler = { ...varsayilanSiparisFiltreleri, bolge: 'ege' as const, sorgu: 'deniz' };
    expect(siparisFiltreleriniOku(siparisFiltreleriniYaz(filtreler))).toEqual(filtreler);
    expect(siparisFiltreleriniYaz(varsayilanSiparisFiltreleri).toString()).toBe('');
  });
});
