import { Skeleton, SkeletonGrid } from '@perf-lab/ui';

export function PageFallback() {
  return (
    <>
      <Skeleton className="mb-8 h-16 w-64" />
      <SkeletonGrid
        count={8}
        label="Sayfa yükleniyor"
        className="grid grid-cols-2 gap-2 xl:grid-cols-4"
        itemClassName="h-56"
      />
    </>
  );
}
