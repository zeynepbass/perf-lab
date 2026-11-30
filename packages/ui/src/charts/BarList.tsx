export type BarDatum = { id: string; label: string; value: number; detail?: string };

type BarListProps = {
  data: readonly BarDatum[];
  formatValue: (value: number) => string;
  label: string;
};

export function BarList({ data, formatValue, label }: BarListProps) {
  const peak = Math.max(1, ...data.map(({ value }) => value));
  return (
    <ul aria-label={label} className="grid gap-3">
      {data.map(({ id, label: name, value, detail }) => (
        <li key={id} title={detail ? `${name}: ${detail}` : name} className="grid gap-1">
          <div className="flex justify-between gap-4 text-sm">
            <span className="truncate">{name}</span>
            <span className="readout shrink-0">{formatValue(value)}</span>
          </div>
          <div className="h-2 bg-raised">
            <div
              className="h-full rounded-r-md bg-(--variant-mark)"
              style={{ width: `${(value / peak) * 100}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
