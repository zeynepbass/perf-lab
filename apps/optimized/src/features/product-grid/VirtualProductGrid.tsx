import { ProductCard } from '@/entities/product/ProductCard';
import { useElementWidth } from '@/shared/lib/useElementWidth';
import type { Product } from '@perf-lab/data';
import { useWindowVirtualizer } from '@tanstack/react-virtual';
import { columnsFor, estimateRowHeight, GRID_GAP } from './gridGeometry';

const OVERSCAN_ROWS = 2;

type VirtualProductGridProps = {
  products: readonly Product[];
  favorites: readonly string[];
  onToggleFavorite: (id: string) => void;
};

export function VirtualProductGrid({
  products,
  favorites,
  onToggleFavorite,
}: VirtualProductGridProps) {
  const { elementRef, width } = useElementWidth<HTMLDivElement>();
  const columns = columnsFor(width);
  const rows = useWindowVirtualizer({
    count: width === 0 ? 0 : Math.ceil(products.length / columns),
    estimateSize: () => estimateRowHeight(width, columns),
    gap: GRID_GAP,
    overscan: OVERSCAN_ROWS,
    scrollMargin: elementRef.current?.offsetTop ?? 0,
  });

  return (
    <div
      ref={elementRef}
      role="list"
      aria-label="Ürün listesi"
      className="relative"
      style={{ height: rows.getTotalSize() }}
    >
      {rows.getVirtualItems().map(({ key, index, start }) => (
        <div
          key={key}
          ref={rows.measureElement}
          data-index={index}
          role="presentation"
          className="absolute inset-x-0 top-0 grid gap-2"
          style={{
            gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
            transform: `translateY(${start - rows.options.scrollMargin}px)`,
          }}
        >
          {products.slice(index * columns, (index + 1) * columns).map((product) => (
            <div key={product.id} role="listitem">
              <ProductCard
                product={product}
                isFavorite={favorites.includes(product.id)}
                onToggleFavorite={() => onToggleFavorite(product.id)}
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
