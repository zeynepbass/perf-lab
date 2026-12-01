import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';
import type { ComponentProps } from 'react';

const dugmeStilleri = cva(
  'inline-flex items-center justify-center gap-2 rounded-sm border font-medium whitespace-nowrap transition-colors duration-(--sure-hizli) disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      niyet: {
        birincil:
          'border-surum bg-surum text-surum-murekkep hover:border-murekkep hover:bg-murekkep hover:text-zemin',
        cerceveli:
          'border-cizgi bg-yuzey text-murekkep hover:border-cizgi-belirgin hover:bg-yukselti',
        sade: 'border-transparent text-murekkep-soluk hover:bg-yukselti hover:text-murekkep',
      },
      olcu: {
        orta: 'h-(--denetim-y) px-4',
        kucuk: 'h-8 px-3 text-sm',
        simge: 'size-(--denetim-y)',
      },
    },
    defaultVariants: { niyet: 'cerceveli', olcu: 'orta' },
  },
);

type DugmeOzellikleri = ComponentProps<'button'> &
  VariantProps<typeof dugmeStilleri> & { asChild?: boolean };

export function Dugme({ niyet, olcu, className, asChild, type: tur, ...props }: DugmeOzellikleri) {
  const Component = asChild ? Slot.Root : 'button';
  return (
    <Component
      className={dugmeStilleri({ niyet, olcu, className })}
      {...(asChild ? {} : { type: tur ?? 'button' })}
      {...props}
    />
  );
}
