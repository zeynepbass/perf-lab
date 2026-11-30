import { selectIsFavorite, selectToggleFavorite, useFavorites } from '@/entities/product/favorites';
import { Button, Icon } from '@perf-lab/ui';

export function FavoriteToggle({ productId }: { productId: string }) {
  const isFavorite = useFavorites(selectIsFavorite(productId));
  const toggle = useFavorites(selectToggleFavorite);

  return (
    <Button intent="primary" aria-pressed={isFavorite} onClick={() => toggle(productId)}>
      <Icon name="star" className="size-4" />
      {isFavorite ? 'Favorilerden çıkar' : 'Favorilere ekle'}
    </Button>
  );
}
