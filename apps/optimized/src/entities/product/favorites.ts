import { create } from 'zustand';

type FavoritesState = {
  ids: ReadonlySet<string>;
  toggle: (id: string) => void;
};

export const useFavorites = create<FavoritesState>()((set) => ({
  ids: new Set(),
  toggle: (id) =>
    set(({ ids }) => {
      const next = new Set(ids);
      if (!next.delete(id)) next.add(id);
      return { ids: next };
    }),
}));

export const selectIsFavorite = (id: string) => (state: FavoritesState) => state.ids.has(id);
export const selectFavoriteCount = (state: FavoritesState) => state.ids.size;
export const selectToggleFavorite = (state: FavoritesState) => state.toggle;
