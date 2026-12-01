import type { Ayarlar } from '@perf-lab/arayuz';
import { createContext, use } from 'react';

type UygulamaDurumuDegeri = {
  ayarlar: Ayarlar;
  ayarlariDegistir: (ayarlar: Ayarlar) => void;
  favoriler: string[];
  favoriDegistir: (kimlik: string) => void;
  gorunurUrunler: number;
  gorunurUrunleriAyarla: (adet: number) => void;
  gorunurSiparisler: number;
  gorunurSiparisleriAyarla: (adet: number) => void;
};

export const UygulamaDurumuBaglami = createContext<UygulamaDurumuDegeri | null>(null);

export function useUygulamaDurumu() {
  const hal = use(UygulamaDurumuBaglami);
  if (!hal) throw new Error('AppState sağlayıcısı bulunamadı');
  return hal;
}
