import {
  channelLabels,
  channels,
  orderStatuses,
  orderStatusLabels,
  regionLabels,
  regions,
  type OrderFilters,
} from '@perf-lab/data';
import { SearchField, SegmentedControl, Select } from '@perf-lab/ui';

type OrderFilterFieldsProps = {
  filters: OrderFilters;
  onChange: (patch: Partial<OrderFilters>) => void;
};

export function OrderFilterFields({ filters, onChange }: OrderFilterFieldsProps) {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2">
      <SegmentedControl
        label="Dönem"
        value={filters.period}
        options={[
          { value: '30', label: '30 gün' },
          { value: '90', label: '90 gün' },
          { value: '365', label: '1 yıl' },
        ]}
        onValueChange={(period) => onChange({ period })}
      />
      <Select
        label="Bölge"
        value={filters.region}
        options={[
          { value: 'all', label: 'Tüm bölgeler' },
          ...regions.map((value) => ({ value, label: regionLabels[value] })),
        ]}
        onValueChange={(region) => onChange({ region })}
        className="flex-1 sm:w-44 sm:flex-none"
      />
      <Select
        label="Kanal"
        value={filters.channel}
        options={[
          { value: 'all', label: 'Tüm kanallar' },
          ...channels.map((value) => ({ value, label: channelLabels[value] })),
        ]}
        onValueChange={(channel) => onChange({ channel })}
        className="flex-1 sm:w-44 sm:flex-none"
      />
      <Select
        label="Durum"
        value={filters.status}
        options={[
          { value: 'all', label: 'Tüm durumlar' },
          ...orderStatuses.map((value) => ({ value, label: orderStatusLabels[value] })),
        ]}
        onValueChange={(status) => onChange({ status })}
        className="flex-1 sm:w-44 sm:flex-none"
      />
      <SearchField
        label="Sipariş ya da müşteri ara"
        value={filters.query}
        onValueChange={(query) => onChange({ query })}
        className="min-w-52 flex-1"
      />
    </div>
  );
}
