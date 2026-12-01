type GostergeKartiOzellikleri = { etiket: string; deger: string; ayrinti?: string };

export function GostergeKarti({ etiket, deger, ayrinti }: GostergeKartiOzellikleri) {
  return (
    <div className="min-w-0 bg-yuzey p-(--kart-dolgu)">
      <p className="text-sm text-murekkep-soluk">{etiket}</p>
      <p className="gosterge mt-1 truncate text-2xl font-semibold tracking-tight">{deger}</p>
      {ayrinti ? <p className="altyazi mt-1">{ayrinti}</p> : null}
    </div>
  );
}
