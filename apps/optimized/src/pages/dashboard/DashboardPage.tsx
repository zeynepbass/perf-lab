import { analytics } from '@/entities/order/analytics/analyticsClient';
import { OrderFilterFields } from '@/features/order-filters/OrderFilterFields';
import { VirtualOrderTable } from '@/features/order-table/VirtualOrderTable';
import { LoadError } from '@/shared/lib/LoadError';
import { useRemoteData } from '@/shared/lib/useRemoteData';
import { useUrlFilters } from '@/shared/lib/useUrlFilters';
import {
  formatCompactCurrency,
  formatInteger,
  formatPercent,
  readOrderFilters,
  writeOrderFilters,
} from '@perf-lab/data';
import {
  BarList,
  KpiCard,
  LineChart,
  PageHeader,
  Panel,
  SkeletonGrid,
  StateMessage,
} from '@perf-lab/ui';
import { useCallback } from 'react';

const filterCodec = { read: readOrderFilters, write: writeOrderFilters };

export default function DashboardPage() {
  const { filters, changeFilters } = useUrlFilters(filterCodec);
  const loadSummary = useCallback(() => analytics.summarize(filters), [filters]);
  const summary = useRemoteData(loadSummary);

  if (summary.status === 'error') return <LoadError onRetry={summary.retry} />;

  const header = <PageHeader title="Siparişler" summary="Son bir yılın 50.000 siparişi" />;

  if (summary.status === 'loading') {
    return (
      <>
        {header}
        <SkeletonGrid
          count={4}
          label="Siparişler yükleniyor"
          className="grid grid-cols-2 gap-4 lg:grid-cols-4"
          itemClassName="h-28"
        />
      </>
    );
  }

  return (
    <>
      {header}
      <OrderFilterFields filters={filters} onChange={changeFilters} />
      <div className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-line bg-line lg:grid-cols-4">
        <KpiCard
          label="Ciro"
          value={formatCompactCurrency(summary.data.revenue)}
          detail="iptaller hariç"
        />
        <KpiCard
          label="Sipariş"
          value={formatInteger(summary.data.orderCount)}
          detail="seçili dönem"
        />
        <KpiCard
          label="Ortalama sepet"
          value={formatCompactCurrency(summary.data.averageOrder)}
          detail="sipariş başına"
        />
        <KpiCard
          label="İptal oranı"
          value={formatPercent(summary.data.cancelRate)}
          detail="adet bazlı"
        />
      </div>
      <div className="mb-4 grid gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <Panel title="Ciro akışı" note="₺ / dönem">
          <LineChart
            points={summary.data.series}
            formatValue={formatCompactCurrency}
            description="Dönem bazında ciro"
          />
        </Panel>
        <Panel title="Bölge">
          <BarList
            data={summary.data.regions}
            formatValue={formatCompactCurrency}
            label="Bölgelere göre ciro"
          />
        </Panel>
        <Panel title="Kanal">
          <BarList
            data={summary.data.channels}
            formatValue={formatCompactCurrency}
            label="Kanallara göre ciro"
          />
        </Panel>
      </div>
      <Panel title="Sipariş tablosu" note={`${formatInteger(summary.data.orderCount)} kayıt`} flush>
        {summary.data.orderCount === 0 ? (
          <StateMessage
            title="Eşleşen sipariş yok"
            description="Dönemi genişletmeyi ya da aramayı temizlemeyi dene."
          />
        ) : (
          <VirtualOrderTable filters={filters} total={summary.data.orderCount} />
        )}
      </Panel>
    </>
  );
}
