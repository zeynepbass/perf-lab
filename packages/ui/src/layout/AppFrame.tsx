import type { ReactNode } from 'react';
import { MetricsBar } from '../metrics/MetricsBar';
import { VariantToggle, type Variant } from './VariantToggle';

type AppFrameProps = {
  variant: Variant;
  siblingHref: string;
  brand: ReactNode;
  navigation: ReactNode;
  children: ReactNode;
};

export const navItemStyles =
  'group relative flex flex-1 flex-col items-center justify-center gap-1 px-2 py-2 text-xs text-ink-muted transition-colors hover:bg-raised hover:text-ink aria-[current=page]:text-ink lg:flex-none lg:flex-row lg:justify-start lg:gap-3 lg:px-4 lg:py-3 lg:text-sm aria-[current=page]:before:absolute aria-[current=page]:before:inset-x-2 aria-[current=page]:before:top-0 aria-[current=page]:before:h-0.5 aria-[current=page]:before:bg-variant-text lg:aria-[current=page]:bg-raised lg:aria-[current=page]:before:inset-x-auto lg:aria-[current=page]:before:inset-y-0 lg:aria-[current=page]:before:left-0 lg:aria-[current=page]:before:h-auto lg:aria-[current=page]:before:w-0.5';

export function AppFrame({ variant, siblingHref, brand, navigation, children }: AppFrameProps) {
  return (
    <div className="min-h-dvh pb-16 lg:pb-0">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-variant focus:px-4 focus:py-2 focus:text-variant-ink"
      >
        İçeriğe geç
      </a>
      <MetricsBar />
      <header className="flex h-14 items-center justify-between gap-4 border-b border-line bg-surface px-4">
        {brand}
        <VariantToggle current={variant} siblingHref={siblingHref} />
      </header>
      <div className="lg:grid lg:grid-cols-[13rem_minmax(0,1fr)]">
        <nav
          aria-label="Ana menü"
          className="fixed inset-x-0 bottom-0 z-30 flex border-t border-line bg-surface lg:sticky lg:inset-auto lg:top-10 lg:block lg:h-[calc(100dvh-2.5rem)] lg:border-t-0 lg:border-r lg:pt-2"
        >
          {navigation}
        </nav>
        <main id="main" tabIndex={-1} className="min-w-0 p-4 outline-none sm:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
