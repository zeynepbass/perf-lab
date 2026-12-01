import { Dialog } from 'radix-ui';
import type { ReactNode } from 'react';
import { Dugme } from './Dugme';
import { Simge } from './Simge';

type YanPanelOzellikleri = { baslik: string; tetikleyici: ReactNode; children: ReactNode };

export function YanPanel({ baslik, tetikleyici, children }: YanPanelOzellikleri) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>{tetikleyici}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-cukur/80" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-x-0 bottom-0 z-50 max-h-[85dvh] overflow-y-auto border-t border-cizgi-belirgin bg-yuzey p-4 outline-none"
        >
          <div className="mb-4 flex items-center justify-between">
            <Dialog.Title className="text-lg font-semibold">{baslik}</Dialog.Title>
            <Dialog.Close asChild>
              <Dugme niyet="sade" olcu="simge" aria-label="Kapat">
                <Simge ad="kapat" />
              </Dugme>
            </Dialog.Close>
          </div>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
