import { toggleItem } from '@/shared/lib/collections';
import {
  brands,
  categoryIds,
  categoryLabels,
  formatCurrency,
  formatInteger,
  PRICE_LIMIT,
  type CatalogFilters,
  type CategoryId,
} from '@perf-lab/data';
import { Button, CheckboxField, RangeSlider, RenderProbe } from '@perf-lab/ui';
import { memo } from 'react';

export type CatalogSelection = Pick<
  CatalogFilters,
  'categories' | 'brands' | 'minPrice' | 'maxPrice' | 'inStock'
>;

type CatalogFilterFieldsProps = {
  counts: Record<CategoryId, number>;
  selection: CatalogSelection;
  onChange: (patch: Partial<CatalogSelection>) => void;
  onReset: () => void;
};

export const CatalogFilterFields = memo(function CatalogFilterFields({
  counts,
  selection,
  onChange,
  onReset,
}: CatalogFilterFieldsProps) {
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
              checked={selection.categories.includes(category)}
              onCheckedChange={() =>
                onChange({ categories: toggleItem(selection.categories, category) })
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
              checked={selection.brands.includes(brand)}
              onCheckedChange={() => onChange({ brands: toggleItem(selection.brands, brand) })}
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
            value={[selection.minPrice, selection.maxPrice]}
            onValueChange={([minPrice, maxPrice]) => onChange({ minPrice, maxPrice })}
            formatValue={formatCurrency}
          />
        </fieldset>
        <CheckboxField
          label="Yalnızca stoktakiler"
          checked={selection.inStock}
          onCheckedChange={(inStock) => onChange({ inStock })}
        />
        <Button onClick={onReset}>Filtreleri temizle</Button>
      </div>
    </RenderProbe>
  );
});
