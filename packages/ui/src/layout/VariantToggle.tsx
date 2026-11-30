export type Variant = 'naive' | 'optimized';

type VariantToggleProps = { current: Variant; siblingHref: string };

const labels: Record<Variant, string> = { naive: 'Naive', optimized: 'Optimized' };
const variants: readonly Variant[] = ['naive', 'optimized'];
const segmentStyles = 'inline-flex h-9 items-center gap-2 px-3 text-sm font-semibold sm:px-4';

export function VariantToggle({ current, siblingHref }: VariantToggleProps) {
  return (
    <div
      role="group"
      aria-label="Sürüm seçimi"
      className="inline-flex overflow-hidden rounded-sm border border-line-strong"
    >
      {variants.map((variant) =>
        variant === current ? (
          <span
            key={variant}
            aria-current="true"
            className={`${segmentStyles} bg-variant text-variant-ink`}
          >
            {labels[variant]}
          </span>
        ) : (
          <a
            key={variant}
            href={siblingHref}
            aria-label={`${labels[variant]} sürümüne geç`}
            className={`${segmentStyles} bg-surface text-ink-muted transition-colors hover:bg-raised hover:text-ink`}
          >
            {labels[variant]}
          </a>
        ),
      )}
    </div>
  );
}
