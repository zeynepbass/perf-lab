export type CubukVerisi = { kimlik: string; etiket: string; deger: number; ayrinti?: string };

type CubukListesiOzellikleri = {
  veri: readonly CubukVerisi[];
  degerBicimle: (deger: number) => string;
  etiket: string;
};

export function CubukListesi({ veri, degerBicimle, etiket }: CubukListesiOzellikleri) {
  const tepe = Math.max(1, ...veri.map(({ deger }) => deger));
  return (
    <ul aria-label={etiket} className="grid gap-3">
      {veri.map(({ kimlik, etiket: ad, deger, ayrinti }) => (
        <li key={kimlik} title={ayrinti ? `${ad}: ${ayrinti}` : ad} className="grid gap-1">
          <div className="flex justify-between gap-4 text-sm">
            <span className="truncate">{ad}</span>
            <span className="gosterge shrink-0">{degerBicimle(deger)}</span>
          </div>
          <div className="h-2 bg-yukselti">
            <div
              className="h-full rounded-r-md bg-(--surum-isaret)"
              style={{ width: `${(deger / tepe) * 100}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
