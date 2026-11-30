import { loadOrders } from '@/entities/order/api';
import { loadProducts } from '@/entities/product/api';
import { GroupingControls } from '@/features/order-grouping/GroupingControls';
import { GroupingResult } from '@/features/order-grouping/GroupingResult';
import { LoadError } from '@/shared/lib/LoadError';
import { useRemoteData } from '@/shared/lib/useRemoteData';
import {
  formatInteger,
  groupOrders,
  type GroupDimension,
  type GroupingReport,
  type ResampleCount,
} from '@perf-lab/data';
import { Badge, PageHeader, SkeletonGrid, StateMessage } from '@perf-lab/ui';
import { useState } from 'react';

async function loadDataset() {
  const orders = await loadOrders();
  const products = await loadProducts();
  return { orders, products };
}

export default function ComputePage() {
  const dataset = useRemoteData(loadDataset);
  const [dimension, setDimension] = useState<GroupDimension>('category');
  const [resamples, setResamples] = useState<ResampleCount>('200');
  const [outcome, setOutcome] = useState<{ report: GroupingReport; duration: number } | null>(null);

  const run = () => {
    if (!dataset.data) return;
    const startedAt = performance.now();
    const report = groupOrders(dataset.data.orders, dataset.data.products, {
      dimension,
      resamples: Number(resamples),
    });
    setOutcome({ report, duration: performance.now() - startedAt });
  };

  if (dataset.status === 'error') return <LoadError onRetry={dataset.retry} />;

  return (
    <>
      <PageHeader
        title="Hesaplama"
        summary="Siparişleri grupla, ortalamanın güven aralığını yeniden örnekleyerek hesapla"
        actions={
          outcome ? (
            <Badge tone="variant">{formatInteger(outcome.duration)} ms, ana iş parçacığı</Badge>
          ) : null
        }
      />
      <GroupingControls
        dimension={dimension}
        resamples={resamples}
        isRunning={false}
        onDimensionChange={setDimension}
        onResamplesChange={setResamples}
        onRun={run}
      />
      {dataset.status === 'loading' ? (
        <SkeletonGrid
          count={2}
          label="Veri kümesi yükleniyor"
          className="grid gap-4 xl:grid-cols-2"
          itemClassName="h-72"
        />
      ) : outcome ? (
        <GroupingResult report={outcome.report} />
      ) : (
        <StateMessage
          icon="compute"
          title="Henüz sonuç yok"
          description="Boyutu ve tekrar sayısını seçip hesaplamayı başlat."
        />
      )}
    </>
  );
}
