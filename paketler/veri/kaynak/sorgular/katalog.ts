import { z } from 'zod';
import type { Urun } from '../model/semalar';
import { markalar, kategoriKimlikleri, type KategoriKimligi } from '../model/sozluk';
import { metniSadelestir } from './sadelestir';

export const FIYAT_SINIRI = 100_000;
export const katalogSiralamalari = [
  'populer',
  'fiyat-artan',
  'fiyat-azalan',
  'puan',
  'yeni',
] as const;
export type KatalogSiralamasi = (typeof katalogSiralamalari)[number];

const virgullu = <Deger extends string>(degerler: readonly Deger[]) =>
  z
    .string()
    .transform((metin) => metin.split(','))
    .transform((parcalar) => degerler.filter((deger) => parcalar.includes(deger)))
    .catch([]);

export const katalogFiltreSemasi = z.object({
  sorgu: z.string().max(80).catch(''),
  kategoriler: virgullu<KategoriKimligi>(kategoriKimlikleri),
  markalar: virgullu<(typeof markalar)[number]>(markalar),
  enDusukFiyat: z.coerce.number().min(0).max(FIYAT_SINIRI).catch(0),
  enYuksekFiyat: z.coerce.number().min(0).max(FIYAT_SINIRI).catch(FIYAT_SINIRI),
  stokta: z
    .literal('1')
    .transform(() => true)
    .catch(false),
  siralama: z.enum(katalogSiralamalari).catch('populer'),
});

export type KatalogFiltreleri = z.infer<typeof katalogFiltreSemasi>;

export const varsayilanKatalogFiltreleri: KatalogFiltreleri = katalogFiltreSemasi.parse({});

export function katalogFiltreleriniOku(parametreler: URLSearchParams): KatalogFiltreleri {
  const ham = Object.fromEntries(parametreler);
  return katalogFiltreSemasi.parse({
    ...ham,
    enDusukFiyat: ham.enDusukFiyat ?? 0,
    enYuksekFiyat: ham.enYuksekFiyat ?? FIYAT_SINIRI,
  });
}

export function katalogFiltreleriniYaz(filtreler: KatalogFiltreleri): URLSearchParams {
  const kayitlar: Record<string, string> = {
    sorgu: filtreler.sorgu,
    kategoriler: filtreler.kategoriler.join(','),
    markalar: filtreler.markalar.join(','),
    enDusukFiyat: filtreler.enDusukFiyat === 0 ? '' : String(filtreler.enDusukFiyat),
    enYuksekFiyat: filtreler.enYuksekFiyat === FIYAT_SINIRI ? '' : String(filtreler.enYuksekFiyat),
    stokta: filtreler.stokta ? '1' : '',
    siralama: filtreler.siralama === 'populer' ? '' : filtreler.siralama,
  };
  return new URLSearchParams(Object.entries(kayitlar).filter(([, deger]) => deger !== ''));
}

type FiltreAdayi = { urun: Urun; aramaMetni: () => string };

function eslestiriciOlustur(filtreler: KatalogFiltreleri) {
  const sorgu = metniSadelestir(filtreler.sorgu.trim());
  const kategoriler = new Set(filtreler.kategoriler);
  const seciliMarkalar = new Set(filtreler.markalar);
  return ({ urun, aramaMetni }: FiltreAdayi) =>
    (kategoriler.size === 0 || kategoriler.has(urun.kategori)) &&
    (seciliMarkalar.size === 0 || seciliMarkalar.has(urun.marka)) &&
    urun.fiyat >= filtreler.enDusukFiyat &&
    (urun.fiyat <= filtreler.enYuksekFiyat || filtreler.enYuksekFiyat === FIYAT_SINIRI) &&
    (!filtreler.stokta || urun.stok > 0) &&
    (sorgu === '' || aramaMetni().includes(sorgu));
}

export function urunleriFiltrele(urunler: readonly Urun[], filtreler: KatalogFiltreleri): Urun[] {
  const eslesmeler = eslestiriciOlustur(filtreler);
  return urunler.filter((urun) => eslesmeler({ urun, aramaMetni: () => metniSadelestir(urun.ad) }));
}

export type UrunDizini = readonly FiltreAdayi[];

export function urunDiziniOlustur(urunler: readonly Urun[]): UrunDizini {
  return urunler.map((urun) => {
    const metin = metniSadelestir(urun.ad);
    return { urun, aramaMetni: () => metin };
  });
}

export function urunDizinindeAra(sira: UrunDizini, filtreler: KatalogFiltreleri): Urun[] {
  return sira.filter(eslestiriciOlustur(filtreler)).map(({ urun }) => urun);
}

const karsilastiricilar: Record<KatalogSiralamasi, (a: Urun, b: Urun) => number> = {
  populer: (a, b) => b.populerlik - a.populerlik,
  'fiyat-artan': (a, b) => a.fiyat - b.fiyat,
  'fiyat-azalan': (a, b) => b.fiyat - a.fiyat,
  puan: (a, b) => b.puan - a.puan || b.yorumSayisi - a.yorumSayisi,
  yeni: (a, b) => b.cikisZamani - a.cikisZamani,
};

export function urunleriSirala(urunler: readonly Urun[], siralama: KatalogSiralamasi): Urun[] {
  return urunler.toSorted(karsilastiricilar[siralama]);
}

export function kategoriyeGoreSay(urunler: readonly Urun[]): Record<KategoriKimligi, number> {
  const adetler = Object.fromEntries(kategoriKimlikleri.map((kimlik) => [kimlik, 0])) as Record<
    KategoriKimligi,
    number
  >;
  for (const { kategori } of urunler) adetler[kategori] += 1;
  return adetler;
}

export function ilgiliUrunleriBul(urunler: readonly Urun[], hedef: Urun, sinir = 6): Urun[] {
  return urunler
    .filter(({ kimlik, kategori }) => kategori === hedef.kategori && kimlik !== hedef.kimlik)
    .toSorted((a, b) => Math.abs(a.fiyat - hedef.fiyat) - Math.abs(b.fiyat - hedef.fiyat))
    .slice(0, sinir);
}
