import type { ReactNode } from 'react';
import { OlcumCubugu } from '../olcumler/OlcumCubugu';
import { SurumAnahtari, type Surum } from './SurumAnahtari';

type UygulamaCercevesiOzellikleri = {
  surum: Surum;
  kardesAdresi: string;
  marka: ReactNode;
  gezinme: ReactNode;
  children: ReactNode;
};

export const gezinmeOgesiStilleri =
  'group relative flex flex-1 flex-col items-center justify-center gap-1 px-2 py-2 text-xs text-murekkep-soluk transition-colors hover:bg-yukselti hover:text-murekkep aria-[current=page]:text-murekkep lg:flex-none lg:flex-row lg:justify-start lg:gap-3 lg:px-4 lg:py-3 lg:text-sm aria-[current=page]:before:absolute aria-[current=page]:before:inset-x-2 aria-[current=page]:before:top-0 aria-[current=page]:before:h-0.5 aria-[current=page]:before:bg-surum-metin lg:aria-[current=page]:bg-yukselti lg:aria-[current=page]:before:inset-x-auto lg:aria-[current=page]:before:inset-y-0 lg:aria-[current=page]:before:left-0 lg:aria-[current=page]:before:h-auto lg:aria-[current=page]:before:w-0.5';

export function UygulamaCercevesi({
  surum,
  kardesAdresi,
  marka,
  gezinme,
  children,
}: UygulamaCercevesiOzellikleri) {
  return (
    <div className="min-h-dvh pb-16 lg:pb-0">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-surum focus:px-4 focus:py-2 focus:text-surum-murekkep"
      >
        İçeriğe geç
      </a>
      <OlcumCubugu />
      <header className="flex h-14 items-center justify-between gap-4 border-b border-cizgi bg-yuzey px-4">
        {marka}
        <SurumAnahtari guncel={surum} kardesAdresi={kardesAdresi} />
      </header>
      <div className="lg:grid lg:grid-cols-[13rem_minmax(0,1fr)]">
        <nav
          aria-label="Ana menü"
          className="fixed inset-x-0 bottom-0 z-30 flex border-t border-cizgi bg-yuzey lg:sticky lg:inset-auto lg:top-10 lg:block lg:h-[calc(100dvh-2.5rem)] lg:border-t-0 lg:border-r lg:pt-2"
        >
          {gezinme}
        </nav>
        <main id="main" tabIndex={-1} className="min-w-0 p-4 outline-none sm:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
