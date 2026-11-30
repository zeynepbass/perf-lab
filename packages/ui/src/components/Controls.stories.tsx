import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Badge } from './Badge';
import { Button } from './Button';
import { CheckboxField } from './CheckboxField';
import { RangeSlider } from './RangeSlider';
import { SearchField } from './SearchField';
import { SegmentedControl } from './SegmentedControl';
import { Select } from './Select';

const sortOptions = [
  { value: 'popular', label: 'En popüler' },
  { value: 'price', label: 'Fiyat' },
] as const;

function ButtonGallery() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button intent="primary">Çalıştır</Button>
      <Button>Dışa aktar</Button>
      <Button intent="quiet">Vazgeç</Button>
      <Button disabled>Kapalı</Button>
      <Badge tone="variant">ölçüldü</Badge>
      <Badge tone="danger">bütçe aşıldı</Badge>
    </div>
  );
}

function FieldGallery() {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<'popular' | 'price'>('popular');
  const [inStock, setInStock] = useState(true);
  const [range, setRange] = useState<[number, number]>([100, 800]);
  return (
    <div className="grid max-w-sm gap-4">
      <SearchField label="Ürün ara" value={query} onValueChange={setQuery} />
      <Select label="Sıralama" value={sort} options={sortOptions} onValueChange={setSort} />
      <SegmentedControl
        label="Sıralama"
        value={sort}
        options={sortOptions}
        onValueChange={setSort}
      />
      <CheckboxField label="Stokta" hint="4.812" checked={inStock} onCheckedChange={setInStock} />
      <RangeSlider
        label="Fiyat"
        min={0}
        max={1000}
        step={10}
        value={range}
        onValueChange={setRange}
        formatValue={(value) => `${value} ₺`}
      />
    </div>
  );
}

const meta = { title: 'Kontroller' } satisfies Meta;
export default meta;

type Story = StoryObj<typeof meta>;

export const Butonlar: Story = { render: ButtonGallery };
export const Alanlar: Story = { render: FieldGallery };
