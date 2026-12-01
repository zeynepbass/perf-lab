import { Profiler, type ReactNode } from 'react';
import { profilCiziminiKaydet } from './depo';

export function CizimSondasi({ kimlik, children }: { kimlik: string; children: ReactNode }) {
  return (
    <Profiler id={kimlik} onRender={profilCiziminiKaydet}>
      {children}
    </Profiler>
  );
}
