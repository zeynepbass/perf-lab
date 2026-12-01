import type { Siparis, Urun } from '../model/semalar';
import type { Kanal, SiparisDurumu, Bolge } from '../model/sozluk';
import { BASVURU_TARIHI } from './urunler';
import { rastgeleOlustur } from './rastgele';

export const SIPARIS_SAYISI = 50_000;
const GUN = 86_400_000;
const GECMIS_GUNLERI = 365;

const bolgeAgirliklari: readonly (readonly [Bolge, number])[] = [
  ['marmara', 34],
  ['ic-anadolu', 22],
  ['ege', 18],
  ['akdeniz', 13],
  ['karadeniz', 8],
  ['dogu', 5],
];
const kanalAgirliklari: readonly (readonly [Kanal, number])[] = [
  ['web', 46],
  ['mobil', 24],
  ['bayi', 21],
  ['ihale', 9],
];
const durumAgirliklari: readonly (readonly [SiparisDurumu, number])[] = [
  ['teslim', 78],
  ['kargoda', 10],
  ['hazirlaniyor', 7],
  ['iptal', 5],
];
const musteriKokleri = [
  'Anka',
  'Boğaz',
  'Çınar',
  'Deniz',
  'Ergene',
  'Fırat',
  'Göksu',
  'Hitit',
  'Ihlara',
  'Kapadokya',
  'Likya',
  'Meriç',
];
const musteriTurleri = ['Teknik', 'Laboratuvar', 'Araştırma', 'Üniversite', 'Medikal', 'Enerji'];

export function siparisUret(
  urunler: readonly Urun[],
  adet = SIPARIS_SAYISI,
  tohum = 77_013,
): Siparis[] {
  const rastgele = rastgeleOlustur(tohum);
  return Array.from({ length: adet }, (_, sira) => {
    const urun = rastgele.sec(urunler);
    const miktar = rastgele.agirlikli([
      [1, 60],
      [2, 22],
      [3, 10],
      [5, 6],
      [12, 2],
    ] as const);
    const yas = Math.floor(rastgele.sonraki() ** 1.25 * GECMIS_GUNLERI * GUN);
    return {
      kimlik: `s-${String(sira + 1).padStart(6, '0')}`,
      urunKimligi: urun.kimlik,
      musteri: `${rastgele.sec(musteriKokleri)} ${rastgele.sec(musteriTurleri)}`,
      bolge: rastgele.agirlikli(bolgeAgirliklari),
      kanal: rastgele.agirlikli(kanalAgirliklari),
      durum: rastgele.agirlikli(durumAgirliklari),
      miktar,
      toplam: urun.fiyat * miktar,
      verilisZamani: BASVURU_TARIHI - yas,
    };
  }).sort((a, b) => b.verilisZamani - a.verilisZamani);
}
