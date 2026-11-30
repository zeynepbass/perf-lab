import { routes } from '@/shared/config/routes';
import { categoryLabels, type Product } from '@perf-lab/data';
import { Icon, RenderProbe } from '@perf-lab/ui';
import { Link } from 'react-router';
import { ProductImage } from './ProductImage';

type ProductCardProps = {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: () => void;
};

export function ProductCard({ product, isFavorite, onToggleFavorite }: ProductCardProps) {
  const price = new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: 'TRY',
    maximumFractionDigits: 0,
  }).format(product.price);

  return (
    <RenderProbe id="product-card">
      <article className="group relative flex h-full flex-col border border-line bg-surface transition-colors hover:border-line-strong">
        <Link to={routes.product(product.id)} className="flex flex-1 flex-col">
          <ProductImage category={product.category} alt="" />
          <span className="flex flex-1 flex-col gap-1 p-3">
            <span className="caption">{categoryLabels[product.category]}</span>
            <span className="line-clamp-2 min-h-[2.75em] text-sm leading-snug font-medium">
              {product.name}
            </span>
            <span className="mt-auto flex items-baseline justify-between pt-2">
              <span className="readout font-semibold">{price}</span>
              <span className="readout text-xs text-ink-muted">{product.rating.toFixed(1)}/5</span>
            </span>
            <span
              className={`readout text-xs ${product.stock > 0 ? 'text-ok-text' : 'text-danger-text'}`}
            >
              {product.stock > 0 ? `stok ${product.stock}` : 'tükendi'}
            </span>
          </span>
        </Link>
        <button
          type="button"
          aria-pressed={isFavorite}
          aria-label={`${product.name} favorilere ekle`}
          onClick={onToggleFavorite}
          className="absolute top-2 right-2 grid size-9 place-items-center rounded-sm border border-line bg-canvas text-ink-muted transition-colors hover:text-ink aria-pressed:bg-variant aria-pressed:text-variant-ink"
        >
          <Icon name="star" className="size-4" />
        </button>
      </article>
    </RenderProbe>
  );
}
