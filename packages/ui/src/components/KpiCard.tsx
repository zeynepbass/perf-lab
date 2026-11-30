type KpiCardProps = { label: string; value: string; detail?: string };

export function KpiCard({ label, value, detail }: KpiCardProps) {
  return (
    <div className="min-w-0 bg-surface p-(--card-pad)">
      <p className="text-sm text-ink-muted">{label}</p>
      <p className="readout mt-1 truncate text-2xl font-semibold tracking-tight">{value}</p>
      {detail ? <p className="caption mt-1">{detail}</p> : null}
    </div>
  );
}
