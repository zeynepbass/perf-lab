import { loadProducts } from '@/entities/product/api';
import { ProductCard } from '@/entities/product/ProductCard';
import { ProductImage } from '@/entities/product/ProductImage';
import { NotFoundPage } from '@/pages/not-found/NotFoundPage';
import { routes } from '@/shared/config/routes';
import { useAppState } from '@/shared/lib/appState';
import { LoadError } from '@/shared/lib/LoadError';
import { useRemoteData } from '@/shared/lib/useRemoteData';
import { useRouteParams } from '@/shared/lib/useRouteParams';
import {
  categoryLabels,
  describeProduct,
  findRelatedProducts,
  formatCurrency,
  formatDate,
  formatInteger,
  listProductSpecs,
  productIdSchema,
} from '@perf-lab/data';
import { Badge, Button, Icon, Skeleton } from '@perf-lab/ui';
import { Link } from 'react-router';
import { z } from 'zod';

const paramsSchema = z.object({ productId: productIdSchema });

export default function ProductPage() {
  const params = useRouteParams(paramsSchema);
  const products = useRemoteData(loadProducts);
  const { favorites, toggleFavorite } = useAppState();

  if (!params) return <NotFoundPage />;
  if (products.status === 'error') return <LoadError onRetry={products.retry} />;
  if (products.status === 'loading') {
    return (
      <div role="status" aria-label="Ürün yükleniyor" className="grid gap-6 lg:grid-cols-2">
        <Skeleton className="aspect-4/3 w-full" />
        <div className="grid content-start gap-4">
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-24" />
          <Skeleton className="h-40" />
        </div>
      </div>
    );
  }

  const product = products.data.find(({ id }) => id === params.productId);
  if (!product) return <NotFoundPage />;
  const related = findRelatedProducts(products.data, product);
  const isFavorite = favorites.includes(product.id);

  return (
    <article>
      <Button asChild intent="quiet" size="sm" className="mb-4 -ml-3">
        <Link to={routes.catalog}>
          <Icon name="back" className="size-4" />
          Kataloğa dön
        </Link>
      </Button>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="grid content-start gap-2">
          <div className="border border-line">
            <ProductImage category={product.category} alt={product.name} />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="overflow-hidden border border-line">
              <div className="origin-top-left scale-200">
                <ProductImage category={product.category} alt="Sol üst ayrıntı" />
              </div>
            </div>
            <div className="overflow-hidden border border-line">
              <div className="origin-bottom-right scale-200">
                <ProductImage category={product.category} alt="Sağ alt ayrıntı" />
              </div>
            </div>
          </div>
        </div>
        <div className="grid content-start gap-5">
          <div>
            <p className="caption">
              {product.id} / {categoryLabels[product.category]}
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
              {product.name}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone={product.stock > 0 ? 'ok' : 'danger'}>
              {product.stock > 0 ? `stok ${product.stock}` : 'tükendi'}
            </Badge>
            <Badge>
              {product.rating.toFixed(1)}/5 ({formatInteger(product.reviewCount)} yorum)
            </Badge>
          </div>
          <p className="readout text-3xl font-semibold">{formatCurrency(product.price)}</p>
          <p className="max-w-prose text-ink-muted">{describeProduct(product)}</p>
          <dl className="border-t border-line">
            {[
              ...listProductSpecs(product),
              { label: 'Çıkış tarihi', value: formatDate(product.releasedAt) },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="flex justify-between gap-4 border-b border-line py-(--cell-y)"
              >
                <dt className="text-ink-muted">{label}</dt>
                <dd className="readout">{value}</dd>
              </div>
            ))}
          </dl>
          <Button
            intent="primary"
            aria-pressed={isFavorite}
            onClick={() => toggleFavorite(product.id)}
          >
            <Icon name="star" className="size-4" />
            {isFavorite ? 'Favorilerden çıkar' : 'Favorilere ekle'}
          </Button>
        </div>
      </div>
      <section aria-labelledby="related-heading" className="mt-10">
        <h2 id="related-heading" className="mb-4 text-xl font-semibold">
          İlgili ürünler
        </h2>
        <ul className="grid grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-6">
          {related.map((item) => (
            <li key={item.id}>
              <ProductCard
                product={item}
                isFavorite={favorites.includes(item.id)}
                onToggleFavorite={() => toggleFavorite(item.id)}
              />
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
