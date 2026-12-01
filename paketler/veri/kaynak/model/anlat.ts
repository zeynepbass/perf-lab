import type { Urun } from './semalar';
import { kategoriEtiketleri, type KategoriKimligi } from './sozluk';

export type UrunTeknikOzelligi = { etiket: string; deger: string };

const kategoriOzellikleri: Record<KategoriKimligi, readonly (readonly [string, string])[]> = {
  osiloskop: [
    ['Bant genişliği', '200 MHz'],
    ['Örnekleme', '2 GSa/s'],
    ['Kanal', '4'],
  ],
  multimetre: [
    ['Çözünürlük', '6½ basamak'],
    ['DC doğruluğu', '%0,0035'],
    ['Kategori', 'CAT III'],
  ],
  spektrometre: [
    ['Dalga boyu', '190–1100 nm'],
    ['Bant aralığı', '1,8 nm'],
    ['Kaynak', 'Xenon'],
  ],
  'termal-kamera': [
    ['Çözünürlük', '640 × 480'],
    ['Hassasiyet', '< 40 mK'],
    ['Aralık', '−20…650 °C'],
  ],
  mikroskop: [
    ['Büyütme', '40–1000×'],
    ['Aydınlatma', 'LED Köhler'],
    ['Tabla', 'Mekanik XY'],
  ],
  santrifuj: [
    ['Hız', '15.000 rpm'],
    ['Kapasite', '24 × 2 ml'],
    ['Gürültü', '< 54 dB'],
  ],
  pipet: [
    ['Hacim', '20–200 µl'],
    ['Sistematik hata', '±%0,6'],
    ['Sterilizasyon', 'Otoklav'],
  ],
  lazer: [
    ['Dalga boyu', '532 nm'],
    ['Güç', '100 mW'],
    ['Kararlılık', '< %1'],
  ],
  algilayici: [
    ['Çıkış', '4–20 mA'],
    ['Doğruluk', '±%0,1'],
    ['Koruma', 'IP67'],
  ],
  'guc-kaynagi': [
    ['Gerilim', '0–60 V'],
    ['Akım', '0–10 A'],
    ['Dalgalanma', '< 1 mV rms'],
  ],
  'sinyal-ureteci': [
    ['Frekans', '1 µHz–120 MHz'],
    ['Çözünürlük', '16 bit'],
    ['Kanal', '2'],
  ],
  terazi: [
    ['Kapasite', '220 g'],
    ['Okunabilirlik', '0,1 mg'],
    ['Kalibrasyon', 'Dahili'],
  ],
};

export function urunOzellikleriniListele({
  kategori,
}: Pick<Urun, 'kategori'>): UrunTeknikOzelligi[] {
  return kategoriOzellikleri[kategori].map(([etiket, deger]) => ({ etiket, deger }));
}

export function urunuAnlat({ marka, kategori }: Pick<Urun, 'marka' | 'kategori'>) {
  return `${marka} imzalı ${kategoriEtiketleri[kategori].toLocaleLowerCase('tr-TR')}, tezgâhta günlük kullanım için kalibre edilmiş olarak gelir. Ölçüm raporu ve iki yıl garanti kutuya dahildir.`;
}
