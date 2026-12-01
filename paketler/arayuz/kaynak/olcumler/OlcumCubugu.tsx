import { useEffect, useState } from 'react';
import { etkilesimleriGozle } from './etkilesimleriGozle';
import { olcumDeposu, type OlcumGoruntusu } from './depo';

const ORNEKLEME_ARALIGI = 400;
const IYI_ETKILESIM = 200;
const IZ_YUVALARI = 24;

const sayiBicimi = new Intl.NumberFormat('tr-TR');

function ayniOkumaMi(a: OlcumGoruntusu, b: OlcumGoruntusu) {
  return (
    a.cizimSayisi === b.cizimSayisi &&
    a.domDugumleri === b.domDugumleri &&
    a.etkilesimler === b.etkilesimler
  );
}

function useOlcumOkumasi() {
  const [okuma, okumayiAyarla] = useState(olcumDeposu.goruntu);

  useEffect(() => {
    const zamanlayici = window.setInterval(() => {
      const sonraki = olcumDeposu.goruntu();
      okumayiAyarla((guncel) => (ayniOkumaMi(guncel, sonraki) ? guncel : sonraki));
    }, ORNEKLEME_ARALIGI);
    const ayril = etkilesimleriGozle(olcumDeposu.etkilesimKaydet);
    return () => {
      window.clearInterval(zamanlayici);
      ayril();
    };
  }, []);

  return okuma;
}

type OkumaOzellikleri = { etiket: string; deger: string; birim?: string; width: string };

function Okuma({ etiket, deger, birim, width: genislik }: OkumaOzellikleri) {
  return (
    <div className="flex items-baseline gap-2 border-l border-cizgi px-3 first:border-l-0 sm:px-4">
      <dt className="altyazi">{etiket}</dt>
      <dd className={`gosterge text-sm font-semibold text-surum-metin ${genislik}`}>
        {deger}
        {birim ? (
          <span className="ml-1 text-xs font-normal text-murekkep-silik">{birim}</span>
        ) : null}
      </dd>
    </div>
  );
}

function EtkilesimIzi({ etkilesimler }: { etkilesimler: readonly number[] }) {
  const tepe = Math.max(IYI_ETKILESIM, ...etkilesimler);
  return (
    <svg
      viewBox={`0 0 ${IZ_YUVALARI * 4} 20`}
      className="hidden h-5 w-24 md:block"
      role="img"
      aria-label="Son etkileşim süreleri"
    >
      <line x1="0" x2={IZ_YUVALARI * 4} y1="19.5" y2="19.5" stroke="var(--cizgi-belirgin)" />
      {etkilesimler.map((sure, sira) => {
        const yukseklik = Math.max(2, (sure / tepe) * 18);
        return (
          <rect
            key={sira}
            x={(IZ_YUVALARI - etkilesimler.length + sira) * 4}
            y={19 - yukseklik}
            width="3"
            height={yukseklik}
            fill={sure > IYI_ETKILESIM ? 'var(--tehlike-metin)' : 'var(--surum-isaret)'}
          />
        );
      })}
    </svg>
  );
}

export function OlcumCubugu() {
  const { cizimSayisi, domDugumleri, sonEtkilesim, etkilesimler } = useOlcumOkumasi();

  return (
    <section
      aria-label="Canlı metrikler"
      className="cetvel sticky top-0 z-30 flex h-10 items-center justify-between border-b border-cizgi bg-cukur"
    >
      <dl className="flex items-center">
        <Okuma etiket="çizim" deger={sayiBicimi.format(cizimSayisi)} width="min-w-[5ch]" />
        <Okuma etiket="düğüm" deger={sayiBicimi.format(domDugumleri)} width="min-w-[5ch]" />
        <Okuma
          etiket="etkileşim"
          deger={sonEtkilesim === null ? '–' : sayiBicimi.format(Math.round(sonEtkilesim))}
          birim="ms"
          width="min-w-[6ch]"
        />
      </dl>
      <div className="pr-4">
        <EtkilesimIzi etkilesimler={etkilesimler} />
      </div>
    </section>
  );
}
