import { loadOrders } from '@/entities/order/api';
import { OrderFilterFields } from '@/features/order-filters/OrderFilterFields';
import { VirtualOrderTable } from '@/features/order-table/VirtualOrderTable';
import { totalsBy } from '@/entities/order/totalsBy';
import { LoadError } from '@/shared/lib/LoadError';
import { useRemoteData } from '@/shared/lib/useRemoteData';
import { useUrlFilters } from '@/shared/lib/useUrlFilters';
import {
  filterOrders,
  formatCompactCurrency,
  formatInteger,
  formatPercent,
  readOrderFilters,
  REFERENCE_DATE,
  summarizeOrders,
  writeOrderFilters,
  type Order,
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
import { useDeferredValue, useMemo } from 'react';

const filterCodec = { read: readOrderFilters, write: writeOrderFilters };
const noOrders: readonly Order[] = [];

export default function DashboardPage() {
  const orders = useRemoteData(loadOrders);
  const { filters, changeFilters } = useUrlFilters(filterCodec);

  const allOrders = orders.data ?? noOrders;
  const deferredFilters = useDeferredValue(filters);
  const matches = useMemo(
    () => filterOrders(allOrders, deferredFilters, REFERENCE_DATE),
    [allOrders, deferredFilters],
  );
  const summary = useMemo(
    () => summarizeOrders(matches, deferredFilters.period, REFERENCE_DATE),
    [matches, deferredFilters.period],
  );
  const regionTotals = useMemo(() => totalsBy(matches, 'region'), [matches]);
  const channelTotals = useMemo(() => totalsBy(matches, 'channel'), [matches]);

  if (orders.status === 'error') return <LoadError onRetry={orders.retry} />;

  const header = <PageHeader title="Siparişler" summary="Son bir yılın 50.000 siparişi" />;

  if (orders.status === 'loading') {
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
          value={formatCompactCurrency(summary.revenue)}
          detail="iptaller hariç"
        />
        <KpiCard label="Sipariş" value={formatInteger(summary.orderCount)} detail="seçili dönem" />
        <KpiCard
          label="Ortalama sepet"
          value={formatCompactCurrency(summary.averageOrder)}
          detail="sipariş başına"
        />
        <KpiCard
          label="İptal oranı"
          value={formatPercent(summary.cancelRate)}
          detail="adet bazlı"
        />
      </div>
      <div className="mb-4 grid gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <Panel title="Ciro akışı" note="₺ / dönem">
          <LineChart
            points={summary.series}
            formatValue={formatCompactCurrency}
            description="Dönem bazında ciro"
          />
        </Panel>
        <Panel title="Bölge">
          <BarList
            data={regionTotals}
            formatValue={formatCompactCurrency}
            label="Bölgelere göre ciro"
          />
        </Panel>
        <Panel title="Kanal">
          <BarList
            data={channelTotals}
            formatValue={formatCompactCurrency}
            label="Kanallara göre ciro"
          />
        </Panel>
      </div>
      <Panel title="Sipariş tablosu" note={`${formatInteger(matches.length)} kayıt`} flush>
        {matches.length === 0 ? (
          <StateMessage
            title="Eşleşen sipariş yok"
            description="Dönemi genişletmeyi ya da aramayı temizlemeyi dene."
          />
        ) : (
          <VirtualOrderTable orders={matches} />
        )}
      </Panel>
    </>
  );
}
