import { selectFavoriteCount, useFavorites } from '@/entities/product/favorites';

export function FavoriteCount() {
  const count = useFavorites(selectFavoriteCount);
  if (count === 0) return null;
  return (
    <span className="readout ml-auto hidden text-xs text-variant-text lg:inline">
      {count} favori
    </span>
  );
}
