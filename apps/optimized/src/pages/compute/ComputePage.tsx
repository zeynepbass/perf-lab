import { analytics } from '@/entities/order/analytics/analyticsClient';
import type { GroupingOutcome } from '@/entities/order/analytics/analyticsApi';
import { orderDatasetQuery } from '@/entities/order/queries';
import { GroupingControls } from '@/features/order-grouping/GroupingControls';
import { GroupingResult } from '@/features/order-grouping/GroupingResult';
import { LoadError } from '@/shared/lib/LoadError';
import { formatInteger, type GroupDimension, type ResampleCount } from '@perf-lab/data';
import { Badge, PageHeader, SkeletonGrid, StateMessage } from '@perf-lab/ui';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';

type GroupingRun =
  { status: 'idle' | 'running' | 'failed' } | { status: 'done'; outcome: GroupingOutcome };

function GroupingSkeleton({ label }: { label: string }) {
  return (
    <SkeletonGrid
      count={2}
      label={label}
      className="grid gap-4 xl:grid-cols-2"
      itemClassName="h-72"
    />
  );
}

function GroupingOutcomeView({ run, onRetry }: { run: GroupingRun; onRetry: () => void }) {
  if (run.status === 'running') return <GroupingSkeleton label="Hesaplanıyor" />;
  if (run.status === 'failed') return <LoadError onRetry={onRetry} />;
  if (run.status === 'done') return <GroupingResult report={run.outcome.report} />;
  return (
    <StateMessage
      icon="compute"
      title="Henüz sonuç yok"
      description="Boyutu ve tekrar sayısını seçip hesaplamayı başlat."
    />
  );
}

export default function ComputePage() {
  const dataset = useQuery(orderDatasetQuery);
  const [dimension, setDimension] = useState<GroupDimension>('category');
  const [resamples, setResamples] = useState<ResampleCount>('200');
  const [run, setRun] = useState<GroupingRun>({ status: 'idle' });

  const start = async () => {
    setRun({ status: 'running' });
    try {
      const outcome = await analytics.group({ dimension, resamples: Number(resamples) });
      setRun({ status: 'done', outcome });
    } catch {
      setRun({ status: 'failed' });
    }
  };

  if (dataset.isError) return <LoadError onRetry={() => dataset.refetch()} />;

  return (
    <>
      <PageHeader
        title="Hesaplama"
        summary="Siparişleri grupla, ortalamanın güven aralığını yeniden örnekleyerek hesapla"
        actions={
          run.status === 'done' ? (
            <Badge tone="variant">{formatInteger(run.outcome.duration)} ms, worker</Badge>
          ) : null
        }
      />
      <GroupingControls
        dimension={dimension}
        resamples={resamples}
        isRunning={run.status === 'running'}
        onDimensionChange={setDimension}
        onResamplesChange={setResamples}
        onRun={start}
      />
      {dataset.isPending ? (
        <GroupingSkeleton label="Veri kümesi yükleniyor" />
      ) : (
        <GroupingOutcomeView run={run} onRetry={start} />
      )}
    </>
  );
}
