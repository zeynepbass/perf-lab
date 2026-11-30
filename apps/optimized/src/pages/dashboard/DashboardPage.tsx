import { loadOrders } from '@/entities/order/api';
import { OrderFilterFields } from '@/features/order-filters/OrderFilterFields';
import { VirtualOrderTable } from '@/features/order-table/VirtualOrderTable';
import { LoadError } from '@/shared/lib/LoadError';
import { useRemoteData } from '@/shared/lib/useRemoteData';
import {
  channelLabels,
  filterOrders,
  formatCompactCurrency,
  formatInteger,
  formatPercent,
  readOrderFilters,
  REFERENCE_DATE,
  regionLabels,
  summarizeOrders,
  writeOrderFilters,
  type Order,
  type OrderFilters,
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
import _ from 'lodash';
import { useState } from 'react';
import { useSearchParams } from 'react-router';

function totalsBy(orders: readonly Order[], key: 'region' | 'channel') {
  const labels: Record<string, string> = key === 'region' ? regionLabels : channelLabels;
  return _.chain(orders)
    .filter(({ status }) => status !== 'cancelled')
    .groupBy(key)
    .map((group, id) => ({ id, label: labels[id] ?? id, value: _.sumBy(group, 'total') }))
    .orderBy('value', 'desc')
    .value();
}

export function DashboardPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const orders = useRemoteData(loadOrders);
  const [filters, setFilters] = useState(() => readOrderFilters(searchParams));

  const changeFilters = (patch: Partial<OrderFilters>) => {
    setFilters({ ...filters, ...patch });
    setSearchParams(writeOrderFilters({ ...filters, ...patch }), { replace: true });
  };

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

  const matches = filterOrders(orders.data, filters, REFERENCE_DATE);
  const summary = summarizeOrders(matches, filters.period, REFERENCE_DATE);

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
            data={totalsBy(matches, 'region')}
            formatValue={formatCompactCurrency}
            label="Bölgelere göre ciro"
          />
        </Panel>
        <Panel title="Kanal">
          <BarList
            data={totalsBy(matches, 'channel')}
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
