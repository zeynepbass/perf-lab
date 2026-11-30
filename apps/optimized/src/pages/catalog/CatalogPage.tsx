import { loadProducts } from '@/entities/product/api';
import { CatalogFilterFields } from '@/features/catalog-filters/CatalogFilterFields';
import { VirtualProductGrid } from '@/features/product-grid/VirtualProductGrid';
import { useAppState } from '@/shared/lib/appState';
import { LoadError } from '@/shared/lib/LoadError';
import { useRemoteData } from '@/shared/lib/useRemoteData';
import {
  defaultCatalogFilters,
  filterProducts,
  formatInteger,
  readCatalogFilters,
  sortProducts,
  writeCatalogFilters,
  type CatalogFilters,
  type CatalogSort,
} from '@perf-lab/data';
import {
  Button,
  Icon,
  PageHeader,
  SearchField,
  Select,
  Sheet,
  SkeletonGrid,
  StateMessage,
  type SelectOption,
} from '@perf-lab/ui';
import { useState } from 'react';
import { useSearchParams } from 'react-router';

const gridStyles = 'grid grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5';

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { favorites, toggleFavorite } = useAppState();
  const products = useRemoteData(loadProducts);
  const [filters, setFilters] = useState(() => readCatalogFilters(searchParams));

  const sortOptions: SelectOption<CatalogSort>[] = [
    { value: 'popular', label: 'En popüler' },
    { value: 'price-asc', label: 'Fiyat: artan' },
    { value: 'price-desc', label: 'Fiyat: azalan' },
    { value: 'rating', label: 'Puan' },
    { value: 'newest', label: 'En yeni' },
  ];

  const changeFilters = (patch: Partial<CatalogFilters>) => {
    setFilters({ ...filters, ...patch });
    setSearchParams(writeCatalogFilters({ ...filters, ...patch }), { replace: true });
  };
  const resetFilters = () => changeFilters(defaultCatalogFilters);

  if (products.status === 'error') return <LoadError onRetry={products.retry} />;

  const allProducts = products.data ?? [];
  const matches = sortProducts(filterProducts(allProducts, filters), filters.sort);
  const filterFields = (
    <CatalogFilterFields
      products={allProducts}
      filters={filters}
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
      <div className="mb-4 flex flex-wrap gap-2">
        <SearchField
          label="Ürün ara"
          value={filters.query}
          onValueChange={(query) => changeFilters({ query })}
          className="min-w-52 flex-1"
        />
        <Select
          label="Sıralama"
          value={filters.sort}
          options={sortOptions}
          onValueChange={(sort) => changeFilters({ sort })}
          className="flex-1 sm:w-48 sm:flex-none"
        />
        <div className="xl:hidden">
          <Sheet
            title="Filtreler"
            trigger={
              <Button>
                <Icon name="filter" className="size-4" />
                Filtreler
              </Button>
            }
          >
            {filterFields}
          </Sheet>
        </div>
      </div>
      <div className="grid gap-6 xl:grid-cols-[15rem_minmax(0,1fr)]">
        <aside aria-label="Katalog filtreleri" className="hidden xl:block">
          {filterFields}
        </aside>
        <section aria-label="Ürünler">
          {products.status === 'loading' ? (
            <SkeletonGrid
              count={12}
              label="Ürünler yükleniyor"
              className={gridStyles}
              itemClassName="h-72"
            />
          ) : matches.length === 0 ? (
            <StateMessage
              title="Eşleşen ürün yok"
              description="Arama metnini kısaltmayı ya da filtreleri gevşetmeyi dene."
              action={<Button onClick={resetFilters}>Filtreleri temizle</Button>}
            />
          ) : (
            <VirtualProductGrid
              products={matches}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
            />
          )}
        </section>
      </div>
    </>
  );
}
