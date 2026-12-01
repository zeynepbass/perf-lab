import { create } from 'zustand';

type FavoriDurumu = {
  kimlikler: ReadonlySet<string>;
  degistir: (kimlik: string) => void;
};

export const useFavoriler = create<FavoriDurumu>()((set) => ({
  kimlikler: new Set(),
  degistir: (kimlik) =>
    set(({ kimlikler }) => {
      const sonraki = new Set(kimlikler);
      if (!sonraki.delete(kimlik)) sonraki.add(kimlik);
      return { kimlikler: sonraki };
    }),
}));

export const favoriMiSec = (kimlik: string) => (hal: FavoriDurumu) => hal.kimlikler.has(kimlik);
export const favoriSayisiniSec = (hal: FavoriDurumu) => hal.kimlikler.size;
export const favoriDegistirmeyiSec = (hal: FavoriDurumu) => hal.degistir;
