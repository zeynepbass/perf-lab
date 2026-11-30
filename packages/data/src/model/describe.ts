import type { Product } from './schemas';
import { categoryLabels, type CategoryId } from './vocabulary';

export type ProductSpec = { label: string; value: string };

const specsByCategory: Record<CategoryId, readonly (readonly [string, string])[]> = {
  oscilloscope: [
    ['Bant genişliği', '200 MHz'],
    ['Örnekleme', '2 GSa/s'],
    ['Kanal', '4'],
  ],
  multimeter: [
    ['Çözünürlük', '6½ basamak'],
    ['DC doğruluğu', '%0,0035'],
    ['Kategori', 'CAT III'],
  ],
  spectrometer: [
    ['Dalga boyu', '190–1100 nm'],
    ['Bant aralığı', '1,8 nm'],
    ['Kaynak', 'Xenon'],
  ],
  'thermal-camera': [
    ['Çözünürlük', '640 × 480'],
    ['Hassasiyet', '< 40 mK'],
    ['Aralık', '−20…650 °C'],
  ],
  microscope: [
    ['Büyütme', '40–1000×'],
    ['Aydınlatma', 'LED Köhler'],
    ['Tabla', 'Mekanik XY'],
  ],
  centrifuge: [
    ['Hız', '15.000 rpm'],
    ['Kapasite', '24 × 2 ml'],
    ['Gürültü', '< 54 dB'],
  ],
  pipette: [
    ['Hacim', '20–200 µl'],
    ['Sistematik hata', '±%0,6'],
    ['Sterilizasyon', 'Otoklav'],
  ],
  laser: [
    ['Dalga boyu', '532 nm'],
    ['Güç', '100 mW'],
    ['Kararlılık', '< %1'],
  ],
  sensor: [
    ['Çıkış', '4–20 mA'],
    ['Doğruluk', '±%0,1'],
    ['Koruma', 'IP67'],
  ],
  'power-supply': [
    ['Gerilim', '0–60 V'],
    ['Akım', '0–10 A'],
    ['Dalgalanma', '< 1 mV rms'],
  ],
  'signal-generator': [
    ['Frekans', '1 µHz–120 MHz'],
    ['Çözünürlük', '16 bit'],
    ['Kanal', '2'],
  ],
  balance: [
    ['Kapasite', '220 g'],
    ['Okunabilirlik', '0,1 mg'],
    ['Kalibrasyon', 'Dahili'],
  ],
};

export function listProductSpecs({ category }: Pick<Product, 'category'>): ProductSpec[] {
  return specsByCategory[category].map(([label, value]) => ({ label, value }));
}

export function describeProduct({ brand, category }: Pick<Product, 'brand' | 'category'>) {
  return `${brand} imzalı ${categoryLabels[category].toLocaleLowerCase('tr-TR')}, tezgâhta günlük kullanım için kalibre edilmiş olarak gelir. Ölçüm raporu ve iki yıl garanti kutuya dahildir.`;
}
