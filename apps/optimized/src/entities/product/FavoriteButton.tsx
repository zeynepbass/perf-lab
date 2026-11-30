import { Icon } from '@perf-lab/ui';
import { selectIsFavorite, selectToggleFavorite, useFavorites } from './favorites';

type FavoriteButtonProps = { productId: string; productName: string };

export function FavoriteButton({ productId, productName }: FavoriteButtonProps) {
  const isFavorite = useFavorites(selectIsFavorite(productId));
  const toggle = useFavorites(selectToggleFavorite);

  return (
    <button
      type="button"
      aria-pressed={isFavorite}
      aria-label={`${productName} favorilere ekle`}
      onClick={() => toggle(productId)}
      className="absolute top-2 right-2 grid size-9 place-items-center rounded-sm border border-line bg-canvas text-ink-muted transition-colors hover:text-ink aria-pressed:bg-variant aria-pressed:text-variant-ink"
    >
      <Icon name="star" className="size-4" />
    </button>
  );
}
