import type { Urun } from '../model/semalar';
import {
  markalar,
  kategoriKimlikleri,
  kategoriEtiketleri,
  type KategoriKimligi,
} from '../model/sozluk';
import { rastgeleOlustur } from './rastgele';

export const KATALOG_BOYUTU = 10_000;
export const BASVURU_TARIHI = Date.UTC(2026, 10, 30);
const GUN = 86_400_000;

const tabanFiyatlar: Record<KategoriKimligi, number> = {
  osiloskop: 18_500,
  multimetre: 2_400,
  spektrometre: 64_000,
  'termal-kamera': 27_000,
  mikroskop: 32_000,
  santrifuj: 21_000,
  pipet: 1_800,
  lazer: 12_500,
  algilayici: 950,
  'guc-kaynagi': 6_200,
  'sinyal-ureteci': 9_800,
  terazi: 7_400,
};

const seri = ['Prizma', 'Delta', 'Yay', 'Sigma', 'Nova', 'Faz', 'Eksen', 'Kiriş', 'Spektra'];
const seviyeler = ['Hafif', 'Usta', 'Üstün', 'Saha', 'Tezgâh', 'Mikro'];

export function urunUret(adet = KATALOG_BOYUTU, tohum = 20_261): Urun[] {
  const rastgele = rastgeleOlustur(tohum);
  return Array.from({ length: adet }, (_, sira) => {
    const kategori = rastgele.sec(kategoriKimlikleri);
    const marka = rastgele.sec(markalar);
    const modelNo = rastgele.tamSayi(100, 989);
    const yayilim = Math.exp(rastgele.olagan() * 0.45);
    return {
      kimlik: `u-${String(sira + 1).padStart(5, '0')}`,
      ad: `${marka} ${rastgele.sec(seri)} ${modelNo} ${rastgele.sec(seviyeler)} ${kategoriEtiketleri[kategori]}`,
      marka,
      kategori,
      fiyat: Math.max(90, Math.round((tabanFiyatlar[kategori] * yayilim) / 10) * 10),
      puan: Math.min(5, Math.max(1, Math.round((4.1 + rastgele.olagan() * 0.5) * 10) / 10)),
      yorumSayisi: Math.floor(Math.exp(rastgele.sonraki() * 7)),
      stok: rastgele.sonraki() < 0.14 ? 0 : rastgele.tamSayi(1, 240),
      cikisZamani: BASVURU_TARIHI - rastgele.tamSayi(0, 1_800) * GUN,
      populerlik: rastgele.tamSayi(0, 100_000),
    };
  });
}
