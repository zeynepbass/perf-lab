import type { ReactNode } from 'react';

type SayfaBasligiOzellikleri = { baslik: string; ozet?: ReactNode; eylemler?: ReactNode };

export function SayfaBasligi({ baslik, ozet, eylemler }: SayfaBasligiOzellikleri) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{baslik}</h1>
        {ozet ? <p className="mt-1 text-murekkep-soluk">{ozet}</p> : null}
      </div>
      {eylemler}
    </div>
  );
}
