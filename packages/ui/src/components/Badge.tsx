import { cva, type VariantProps } from 'class-variance-authority';
import type { ReactNode } from 'react';

const badgeStyles = cva(
  'readout inline-flex items-center gap-1 rounded-xs border px-1.5 py-0.5 text-xs whitespace-nowrap',
  {
    variants: {
      tone: {
        neutral: 'border-line text-ink-muted',
        variant: 'border-variant-text text-variant-text',
        ok: 'border-ok-text/50 text-ok-text',
        danger: 'border-danger-text/50 text-danger-text',
      },
    },
    defaultVariants: { tone: 'neutral' },
  },
);

type BadgeProps = VariantProps<typeof badgeStyles> & { children: ReactNode };

export function Badge({ tone, children }: BadgeProps) {
  return <span className={badgeStyles({ tone })}>{children}</span>;
}
