import { UygulamaDurumuBaglami } from '@/ortak/yardimcilar/uygulamaDurumu';
import { ayarlariOku, ayarlariSakla, type Ayarlar } from '@perf-lab/arayuz';
import { useState, type ReactNode } from 'react';

export function UygulamaDurumu({ children }: { children: ReactNode }) {
  const [ayarlar, ayarlariKur] = useState(ayarlariOku);
  const [favoriler, favorileriAyarla] = useState<string[]>([]);
  const [gorunurUrunler, gorunurUrunleriAyarla] = useState(200);
  const [gorunurSiparisler, gorunurSiparisleriAyarla] = useState(300);

  const ayarlariDegistir = (sonraki: Ayarlar) => {
    ayarlariSakla(sonraki);
    ayarlariKur(sonraki);
  };

  const favoriDegistir = (kimlik: string) => {
    favorileriAyarla(
      favoriler.includes(kimlik)
        ? favoriler.filter((favori) => favori !== kimlik)
        : [...favoriler, kimlik],
    );
  };

  return (
    <UygulamaDurumuBaglami
      value={{
        ayarlar,
        ayarlariDegistir,
        favoriler,
        favoriDegistir,
        gorunurUrunler,
        gorunurUrunleriAyarla,
        gorunurSiparisler,
        gorunurSiparisleriAyarla,
      }}
    >
      {children}
    </UygulamaDurumuBaglami>
  );
}
