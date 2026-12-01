export type Surum = 'yavas' | 'hizli';

type SurumAnahtariOzellikleri = { guncel: Surum; kardesAdresi: string };

const etiketler: Record<Surum, string> = { yavas: 'Yavaş', hizli: 'Hızlı' };
const surumler: readonly Surum[] = ['yavas', 'hizli'];
const bolumStilleri = 'inline-flex h-9 items-center gap-2 px-3 text-sm font-semibold sm:px-4';

export function SurumAnahtari({ guncel, kardesAdresi }: SurumAnahtariOzellikleri) {
  return (
    <div
      role="group"
      aria-label="Sürüm seçimi"
      className="inline-flex overflow-hidden rounded-sm border border-cizgi-belirgin"
    >
      {surumler.map((surum) =>
        surum === guncel ? (
          <span
            key={surum}
            aria-current="true"
            className={`${bolumStilleri} bg-surum text-surum-murekkep`}
          >
            {etiketler[surum]}
          </span>
        ) : (
          <a
            key={surum}
            href={kardesAdresi}
            aria-label={`${etiketler[surum]} sürümüne geç`}
            className={`${bolumStilleri} bg-yuzey text-murekkep-soluk transition-colors hover:bg-yukselti hover:text-murekkep`}
          >
            {etiketler[surum]}
          </a>
        ),
      )}
    </div>
  );
}
