import { siparisUret, urunUret, BASVURU_TARIHI } from '../ureticiler';
import { urunuAnlat, urunOzellikleriniListele } from '../model/anlat';
import {
  kisaParaBicimle,
  paraBicimle,
  tarihBicimle,
  tamSayiBicimle,
  yuzdeBicimle,
} from '../model/bicim';
import { kategoriKimlikleri } from '../model/sozluk';
import { gruplamaBoyutlari, siparisleriGrupla } from './gruplama';
import { dagilimGrafigi, aritmetikOrtalama, ceyreklik, standartSapma, birikim } from './istatistik';
import { siparisleriOzetle } from './ozet';

const urunler = urunUret(200);
const siparisler = siparisUret(urunler, 600);

describe('istatistik', () => {
  it('betimsel değerleri hesaplar', () => {
    expect(birikim([1, 2, 3])).toBe(6);
    expect(aritmetikOrtalama([1, 2, 3])).toBe(2);
    expect(standartSapma([2, 4, 4, 4, 5, 5, 7, 9])).toBeCloseTo(2.138, 3);
    expect(ceyreklik([1, 2, 3, 4], 0.5)).toBe(2.5);
  });

  it('boş girdiyi karşılar', () => {
    expect([aritmetikOrtalama([]), standartSapma([1]), ceyreklik([], 0.5)]).toEqual([0, 0, 0]);
  });

  it('uç değerleri son kutuda toplar', () => {
    expect(dagilimGrafigi([1, 5, 999], 2, 10).map(({ adet }) => adet)).toEqual([1, 2]);
  });
});

describe('siparisleriOzetle', () => {
  it('ciroyu seriyle eşitler', () => {
    const ozet = siparisleriOzetle(siparisler, '365', BASVURU_TARIHI);
    const cizilen = ozet.seri.reduce((toplam, { deger }) => toplam + deger, 0);
    expect(cizilen).toBe(ozet.ciro);
    expect(ozet.siparisSayisi).toBe(600);
    expect(ozet.iptalOrani).toBeGreaterThan(0);
  });

  it('boş girdiyi karşılar', () => {
    expect(siparisleriOzetle([], '30', BASVURU_TARIHI)).toMatchObject({
      ciro: 0,
      ortalamaSiparis: 0,
      iptalOrani: 0,
    });
  });
});

describe('siparisleriGrupla', () => {
  it.each(gruplamaBoyutlari)('siparişleri %s boyutunda böler', (boyut) => {
    const rapor = siparisleriGrupla(siparisler, urunler, { boyut, ornekleme: 20 });
    expect(rapor.gruplar.reduce((toplam, { adet }) => toplam + adet, 0)).toBe(600);
    expect(rapor.dagilim.reduce((toplam, { adet }) => toplam + adet, 0)).toBe(600);
    for (const { aritmetikOrtalama: ortalama, guven } of rapor.gruplar) {
      expect(guven[0]).toBeLessThanOrEqual(guven[1]);
      expect(ortalama).toBeGreaterThan(0);
    }
  });

  it('deterministiktir ve bilinmeyen ürünleri atlar', () => {
    const istek = { boyut: 'marka', ornekleme: 10 } as const;
    expect(siparisleriGrupla(siparisler, urunler, istek)).toEqual(
      siparisleriGrupla(siparisler, urunler, istek),
    );
    expect(siparisleriGrupla(siparisler, [], istek).gruplar).toEqual([]);
  });
});

describe('sunum', () => {
  it('Türkçe kurallarla biçimlendirir', () => {
    expect(paraBicimle(1234)).toContain('1.234');
    expect(tamSayiBicimle(1234567)).toBe('1.234.567');
    expect(yuzdeBicimle(0.052)).toBe('%5,2');
    expect(tarihBicimle(BASVURU_TARIHI)).toBe('30 Kas 2026');
    expect(kisaParaBicimle(1_500_000)).toContain('1,5');
  });

  it.each(kategoriKimlikleri)('%s açıklamasını üretir', (kategori) => {
    expect(urunOzellikleriniListele({ kategori })).toHaveLength(3);
    expect(urunuAnlat({ marka: 'Norda', kategori })).toContain('Norda');
  });
});
