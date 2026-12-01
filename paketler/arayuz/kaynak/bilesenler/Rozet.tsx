import { cva, type VariantProps } from 'class-variance-authority';
import type { ReactNode } from 'react';

const rozetStilleri = cva(
  'gosterge inline-flex items-center gap-1 rounded-xs border px-1.5 py-0.5 text-xs whitespace-nowrap',
  {
    variants: {
      ton: {
        notr: 'border-cizgi text-murekkep-soluk',
        surum: 'border-surum-metin text-surum-metin',
        olumlu: 'border-olumlu-metin/50 text-olumlu-metin',
        tehlike: 'border-tehlike-metin/50 text-tehlike-metin',
      },
    },
    defaultVariants: { ton: 'notr' },
  },
);

type RozetOzellikleri = VariantProps<typeof rozetStilleri> & { children: ReactNode };

export function Rozet({ ton, children }: RozetOzellikleri) {
  return <span className={rozetStilleri({ ton })}>{children}</span>;
}
