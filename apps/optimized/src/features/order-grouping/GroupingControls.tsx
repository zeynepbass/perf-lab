import {
  groupDimensions,
  resampleCounts,
  type GroupDimension,
  type ResampleCount,
} from '@perf-lab/data';
import { Button, Icon, SegmentedControl } from '@perf-lab/ui';

const dimensionLabels: Record<GroupDimension, string> = {
  region: 'Bölge',
  channel: 'Kanal',
  category: 'Kategori',
  brand: 'Marka',
};

type GroupingControlsProps = {
  dimension: GroupDimension;
  resamples: ResampleCount;
  isRunning: boolean;
  onDimensionChange: (dimension: GroupDimension) => void;
  onResamplesChange: (resamples: ResampleCount) => void;
  onRun: () => void;
};

export function GroupingControls({
  dimension,
  resamples,
  isRunning,
  onDimensionChange,
  onResamplesChange,
  onRun,
}: GroupingControlsProps) {
  return (
    <div className="mb-4 flex flex-wrap items-end gap-4">
      <div className="grid gap-1">
        <span className="caption">gruplama</span>
        <SegmentedControl
          label="Gruplama boyutu"
          value={dimension}
          options={groupDimensions.map((value) => ({ value, label: dimensionLabels[value] }))}
          onValueChange={onDimensionChange}
        />
      </div>
      <div className="grid gap-1">
        <span className="caption">bootstrap tekrarı</span>
        <SegmentedControl
          label="Bootstrap tekrarı"
          value={resamples}
          options={resampleCounts.map((value) => ({ value, label: value }))}
          onValueChange={onResamplesChange}
        />
      </div>
      <Button intent="primary" disabled={isRunning} onClick={onRun}>
        <Icon name="play" className="size-4" />
        {isRunning ? 'Hesaplanıyor' : 'Hesapla'}
      </Button>
    </div>
  );
}
