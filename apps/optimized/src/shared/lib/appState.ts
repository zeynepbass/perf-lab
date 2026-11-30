import type { Settings } from '@perf-lab/ui';
import { createContext, use } from 'react';

type AppStateValue = {
  settings: Settings;
  changeSettings: (settings: Settings) => void;
  favorites: string[];
  toggleFavorite: (id: string) => void;
  visibleProducts: number;
  setVisibleProducts: (count: number) => void;
  visibleOrders: number;
  setVisibleOrders: (count: number) => void;
};

export const AppStateContext = createContext<AppStateValue | null>(null);

export function useAppState() {
  const state = use(AppStateContext);
  if (!state) throw new Error('AppState sağlayıcısı bulunamadı');
  return state;
}
