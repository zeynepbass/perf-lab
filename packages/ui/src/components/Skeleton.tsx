type SkeletonProps = { className?: string };

export function Skeleton({ className = 'h-4 w-full' }: SkeletonProps) {
  return <div aria-hidden="true" className={`skeleton rounded-xs ${className}`} />;
}

type SkeletonGridProps = { count: number; itemClassName: string; className: string; label: string };

export function SkeletonGrid({ count, itemClassName, className, label }: SkeletonGridProps) {
  return (
    <div role="status" aria-label={label} className={className}>
      {Array.from({ length: count }, (_, index) => (
        <Skeleton key={index} className={itemClassName} />
      ))}
    </div>
  );
}
