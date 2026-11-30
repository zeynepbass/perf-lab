import { routes } from '@/shared/config/routes';
import { prefetchHandlers } from '@/shared/lib/pagePrefetch';
import { categoryLabels, formatCurrency, type Product } from '@perf-lab/data';
import { RenderProbe } from '@perf-lab/ui';
import { memo } from 'react';
import { Link } from 'react-router';
import { FavoriteButton } from './FavoriteButton';
import { cardImageSizes, ProductImage } from './ProductImage';

type ProductCardProps = { product: Product; priority?: boolean };

export const ProductCard = memo(function ProductCard({
  product,
  priority = false,
}: ProductCardProps) {
  return (
    <RenderProbe id="product-card">
      <article className="group relative flex h-full flex-col border border-line bg-surface transition-colors hover:border-line-strong">
        <Link
          to={routes.product(product.id)}
          className="flex flex-1 flex-col"
          {...prefetchHandlers('product')}
        >
          <ProductImage
            category={product.category}
            alt=""
            sizes={cardImageSizes}
            priority={priority}
          />
          <span className="flex flex-1 flex-col gap-1 p-3">
            <span className="caption">{categoryLabels[product.category]}</span>
            <span className="line-clamp-2 min-h-[2.75em] text-sm leading-snug font-medium">
              {product.name}
            </span>
            <span className="mt-auto flex items-baseline justify-between pt-2">
              <span className="readout font-semibold">{formatCurrency(product.price)}</span>
              <span className="readout text-xs text-ink-muted">{product.rating.toFixed(1)}/5</span>
            </span>
            <span
              className={`readout text-xs ${product.stock > 0 ? 'text-ok-text' : 'text-danger-text'}`}
            >
              {product.stock > 0 ? `stok ${product.stock}` : 'tükendi'}
            </span>
          </span>
        </Link>
        <FavoriteButton productId={product.id} productName={product.name} />
      </article>
    </RenderProbe>
  );
});
