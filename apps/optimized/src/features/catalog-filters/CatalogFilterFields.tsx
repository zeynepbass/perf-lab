import { toggleItem } from '@/shared/lib/collections';
import {
  brands,
  categoryIds,
  categoryLabels,
  countByCategory,
  formatCurrency,
  formatInteger,
  PRICE_LIMIT,
  type CatalogFilters,
  type Product,
} from '@perf-lab/data';
import { Button, CheckboxField, RangeSlider, RenderProbe } from '@perf-lab/ui';

type CatalogFilterFieldsProps = {
  products: readonly Product[];
  filters: CatalogFilters;
  onChange: (patch: Partial<CatalogFilters>) => void;
  onReset: () => void;
};

export function CatalogFilterFields({
  products,
  filters,
  onChange,
  onReset,
}: CatalogFilterFieldsProps) {
  const counts = countByCategory(products);

  return (
    <RenderProbe id="catalog-filters">
      <div className="grid gap-6">
        <fieldset>
          <legend className="mb-2 font-semibold">Kategori</legend>
          {categoryIds.map((category) => (
            <CheckboxField
              key={category}
              label={categoryLabels[category]}
              hint={formatInteger(counts[category])}
              checked={filters.categories.includes(category)}
              onCheckedChange={() =>
                onChange({ categories: toggleItem(filters.categories, category) })
              }
            />
          ))}
        </fieldset>
        <fieldset>
          <legend className="mb-2 font-semibold">Marka</legend>
          {brands.map((brand) => (
            <CheckboxField
              key={brand}
              label={brand}
              checked={filters.brands.includes(brand)}
              onCheckedChange={() => onChange({ brands: toggleItem(filters.brands, brand) })}
            />
          ))}
        </fieldset>
        <fieldset>
          <legend className="mb-2 font-semibold">Fiyat</legend>
          <RangeSlider
            label="Fiyat"
            min={0}
            max={PRICE_LIMIT}
            step={500}
            value={[filters.minPrice, filters.maxPrice]}
            onValueChange={([minPrice, maxPrice]) => onChange({ minPrice, maxPrice })}
            formatValue={formatCurrency}
          />
        </fieldset>
        <CheckboxField
          label="Yalnızca stoktakiler"
          checked={filters.inStock}
          onCheckedChange={(inStock) => onChange({ inStock })}
        />
        <Button onClick={onReset}>Filtreleri temizle</Button>
      </div>
    </RenderProbe>
  );
}
