import { AppStateContext } from '@/shared/lib/appState';
import { readSettings, storeSettings, type Settings } from '@perf-lab/ui';
import { useState, type ReactNode } from 'react';

export function AppState({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState(readSettings);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [visibleProducts, setVisibleProducts] = useState(200);
  const [visibleOrders, setVisibleOrders] = useState(300);

  const changeSettings = (next: Settings) => {
    storeSettings(next);
    setSettings(next);
  };

  const toggleFavorite = (id: string) => {
    setFavorites(
      favorites.includes(id) ? favorites.filter((favorite) => favorite !== id) : [...favorites, id],
    );
  };

  return (
    <AppStateContext
      value={{
        settings,
        changeSettings,
        favorites,
        toggleFavorite,
        visibleProducts,
        setVisibleProducts,
        visibleOrders,
        setVisibleOrders,
      }}
    >
      {children}
    </AppStateContext>
  );
}
