import type { ReactNode } from 'react';
import { Simge, type SimgeAdi } from './Simge';

type DurumIletisiOzellikleri = {
  baslik: string;
  aciklama: string;
  simge?: SimgeAdi;
  kod?: string;
  eylem?: ReactNode;
  ton?: 'notr' | 'hata';
};

export function DurumIletisi({
  baslik,
  aciklama,
  simge = 'bos',
  kod,
  eylem,
  ton = 'notr',
}: DurumIletisiOzellikleri) {
  return (
    <div
      role={ton === 'hata' ? 'alert' : 'status'}
      className="grid justify-items-start gap-3 rounded-md border border-dashed border-cizgi-belirgin bg-yuzey p-6 sm:p-10"
    >
      <Simge
        ad={ton === 'hata' ? 'alert' : simge}
        className={`size-7 ${ton === 'hata' ? 'text-tehlike-metin' : 'text-murekkep-silik'}`}
      />
      {kod ? <p className="gosterge text-4xl font-semibold text-surum-metin">{kod}</p> : null}
      <h2 className="text-xl font-semibold">{baslik}</h2>
      <p className="max-w-prose text-murekkep-soluk">{aciklama}</p>
      {eylem}
    </div>
  );
}
