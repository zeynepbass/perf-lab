import type { CatalogFilters, CatalogSort } from '@perf-lab/data';
import { Button, Icon, SearchField, Select, Sheet, type SelectOption } from '@perf-lab/ui';
import type { ReactNode } from 'react';

const sortOptions: readonly SelectOption<CatalogSort>[] = [
  { value: 'popular', label: 'En popüler' },
  { value: 'price-asc', label: 'Fiyat: artan' },
  { value: 'price-desc', label: 'Fiyat: azalan' },
  { value: 'rating', label: 'Puan' },
  { value: 'newest', label: 'En yeni' },
];

type CatalogToolbarProps = {
  query: string;
  sort: CatalogSort;
  onChange: (patch: Partial<Pick<CatalogFilters, 'query' | 'sort'>>) => void;
  filterFields: ReactNode;
};

export function CatalogToolbar({ query, sort, onChange, filterFields }: CatalogToolbarProps) {
  return (
    <div className="mb-4 flex flex-wrap gap-2">
      <SearchField
        label="Ürün ara"
        value={query}
        onValueChange={(value) => onChange({ query: value })}
        className="min-w-52 flex-1"
      />
      <Select
        label="Sıralama"
        value={sort}
        options={sortOptions}
        onValueChange={(value) => onChange({ sort: value })}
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
  );
}
