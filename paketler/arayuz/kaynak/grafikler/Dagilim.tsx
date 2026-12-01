export type DagilimAraligi = { baslangic: number; bitis: number; adet: number };

type DagilimOzellikleri = {
  dilimler: readonly DagilimAraligi[];
  ucBicimle: (deger: number) => string;
  etiket: string;
};

export function Dagilim({ dilimler, ucBicimle, etiket }: DagilimOzellikleri) {
  const tepe = Math.max(1, ...dilimler.map(({ adet }) => adet));
  const ilk = dilimler[0];
  const sonuncu = dilimler.at(-1);
  return (
    <figure aria-label={etiket} className="flex h-full flex-col">
      <div className="flex min-h-44 flex-1 items-end gap-0.5 border-b border-cizgi-belirgin">
        {dilimler.map(({ baslangic, bitis, adet }) => (
          <div
            key={baslangic}
            title={`${ucBicimle(baslangic)} – ${ucBicimle(bitis)}: ${adet}`}
            className="flex flex-1 items-end self-stretch transition-colors hover:bg-yukselti"
          >
            <div
              className="w-full rounded-t-sm bg-(--surum-isaret)"
              style={{ height: `${(adet / tepe) * 100}%` }}
            />
          </div>
        ))}
      </div>
      <figcaption className="altyazi mt-2 flex justify-between">
        <span>{ilk ? ucBicimle(ilk.baslangic) : ''}</span>
        <span>{sonuncu ? ucBicimle(sonuncu.bitis) : ''}</span>
      </figcaption>
    </figure>
  );
}
