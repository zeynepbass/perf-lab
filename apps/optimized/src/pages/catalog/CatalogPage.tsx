import { loadProducts } from '@/entities/product/api';
import { CatalogFilterFields } from '@/features/catalog-filters/CatalogFilterFields';
import { CatalogToolbar } from '@/features/catalog-filters/CatalogToolbar';
import { VirtualProductGrid } from '@/features/product-grid/VirtualProductGrid';
import { LoadError } from '@/shared/lib/LoadError';
import { useRemoteData } from '@/shared/lib/useRemoteData';
import { useUrlFilters } from '@/shared/lib/useUrlFilters';
import {
  countByCategory,
  createProductIndex,
  defaultCatalogFilters,
  formatInteger,
  readCatalogFilters,
  searchProductIndex,
  sortProducts,
  writeCatalogFilters,
  type Product,
} from '@perf-lab/data';
import { Button, PageHeader, SkeletonGrid, StateMessage } from '@perf-lab/ui';
import { useCallback, useDeferredValue, useMemo } from 'react';

const filterCodec = { read: readCatalogFilters, write: writeCatalogFilters };
const noProducts: readonly Product[] = [];

export default function CatalogPage() {
  const products = useRemoteData(loadProducts);
  const { filters, changeFilters } = useUrlFilters(filterCodec);
  const resetFilters = useCallback(() => changeFilters(defaultCatalogFilters), [changeFilters]);

  const allProducts = products.data ?? noProducts;
  const counts = useMemo(() => countByCategory(allProducts), [allProducts]);
  const index = useMemo(() => createProductIndex(allProducts), [allProducts]);
  const deferredFilters = useDeferredValue(filters);
  const isStale = deferredFilters !== filters;
  const matches = useMemo(
    () => sortProducts(searchProductIndex(index, deferredFilters), deferredFilters.sort),
    [index, deferredFilters],
  );
  const { categories, brands, minPrice, maxPrice, inStock } = filters;
  const selection = useMemo(
    () => ({ categories, brands, minPrice, maxPrice, inStock }),
    [categories, brands, minPrice, maxPrice, inStock],
  );

  if (products.status === 'error') return <LoadError onRetry={products.retry} />;

  const filterFields = (
    <CatalogFilterFields
      counts={counts}
      selection={selection}
      onChange={changeFilters}
      onReset={resetFilters}
    />
  );

  return (
    <>
      <PageHeader
        title="Katalog"
        summary={
          <>
            <span className="readout">{formatInteger(matches.length)}</span> ürün
          </>
        }
      />
      <CatalogToolbar
        query={filters.query}
        sort={filters.sort}
        onChange={changeFilters}
        filterFields={filterFields}
      />
      <div className="grid gap-6 xl:grid-cols-[15rem_minmax(0,1fr)]">
        <aside aria-label="Katalog filtreleri" className="hidden xl:block">
          {filterFields}
        </aside>
        <section
          aria-label="Ürünler"
          aria-busy={isStale}
          className="transition-opacity aria-busy:opacity-60"
        >
          {products.status === 'loading' ? (
            <SkeletonGrid
              count={12}
              label="Ürünler yükleniyor"
              className="grid grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-4"
              itemClassName="h-72"
            />
          ) : matches.length === 0 ? (
            <StateMessage
              title="Eşleşen ürün yok"
              description="Arama metnini kısaltmayı ya da filtreleri gevşetmeyi dene."
              action={<Button onClick={resetFilters}>Filtreleri temizle</Button>}
            />
          ) : (
            <VirtualProductGrid products={matches} />
          )}
        </section>
      </div>
    </>
  );
}
