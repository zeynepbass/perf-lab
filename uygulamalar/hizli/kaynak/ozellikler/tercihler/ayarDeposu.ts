import { ayarlariOku, ayarlariSakla, type Ayarlar } from '@perf-lab/arayuz';
import { create } from 'zustand';

type AyarlarDurumu = {
  ayarlar: Ayarlar;
  degisim: (ayarlar: Ayarlar) => void;
};

export const useAyarlar = create<AyarlarDurumu>()((set) => ({
  ayarlar: ayarlariOku(),
  degisim: (ayarlar) => {
    ayarlariSakla(ayarlar);
    set({ ayarlar });
  },
}));
