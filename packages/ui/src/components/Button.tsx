import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';
import type { ComponentProps } from 'react';

const buttonStyles = cva(
  'inline-flex items-center justify-center gap-2 rounded-sm border font-medium whitespace-nowrap transition-colors duration-(--duration-fast) disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      intent: {
        primary:
          'border-variant bg-variant text-variant-ink hover:border-ink hover:bg-ink hover:text-canvas',
        outline: 'border-line bg-surface text-ink hover:border-line-strong hover:bg-raised',
        quiet: 'border-transparent text-ink-muted hover:bg-raised hover:text-ink',
      },
      size: {
        md: 'h-(--control-h) px-4',
        sm: 'h-8 px-3 text-sm',
        icon: 'size-(--control-h)',
      },
    },
    defaultVariants: { intent: 'outline', size: 'md' },
  },
);

type ButtonProps = ComponentProps<'button'> &
  VariantProps<typeof buttonStyles> & { asChild?: boolean };

export function Button({ intent, size, className, asChild, type, ...props }: ButtonProps) {
  const Component = asChild ? Slot.Root : 'button';
  return (
    <Component
      className={buttonStyles({ intent, size, className })}
      {...(asChild ? {} : { type: type ?? 'button' })}
      {...props}
    />
  );
}
