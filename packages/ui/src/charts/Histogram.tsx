export type HistogramBin = { from: number; to: number; count: number };

type HistogramProps = {
  bins: readonly HistogramBin[];
  formatEdge: (value: number) => string;
  label: string;
};

export function Histogram({ bins, formatEdge, label }: HistogramProps) {
  const peak = Math.max(1, ...bins.map(({ count }) => count));
  const first = bins[0];
  const last = bins.at(-1);
  return (
    <figure aria-label={label} className="flex h-full flex-col">
      <div className="flex min-h-44 flex-1 items-end gap-0.5 border-b border-line-strong">
        {bins.map(({ from, to, count }) => (
          <div
            key={from}
            title={`${formatEdge(from)} – ${formatEdge(to)}: ${count}`}
            className="flex flex-1 items-end self-stretch transition-colors hover:bg-raised"
          >
            <div
              className="w-full rounded-t-sm bg-(--variant-mark)"
              style={{ height: `${(count / peak) * 100}%` }}
            />
          </div>
        ))}
      </div>
      <figcaption className="caption mt-2 flex justify-between">
        <span>{first ? formatEdge(first.from) : ''}</span>
        <span>{last ? formatEdge(last.to) : ''}</span>
      </figcaption>
    </figure>
  );
}
