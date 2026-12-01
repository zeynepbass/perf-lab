import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';

export type CizgiNoktasi = { etiket: string; deger: number };

type CizgiGrafikOzellikleri = {
  noktalar: readonly CizgiNoktasi[];
  degerBicimle: (deger: number) => string;
  aciklama: string;
};

const VARSAYILAN_GENISLIK = 720;
const ETIKET_GENISLIGI = 96;
const YUKSEKLIK = 240;
const IC_BOSLUK = { tepeNokta: 16, sag: 16, alt: 28, sol: 64 };
const CIZIM_YUKSEKLIGI = YUKSEKLIK - IC_BOSLUK.tepeNokta - IC_BOSLUK.alt;
const CENTIK_ORANLARI = [0, 0.25, 0.5, 0.75, 1];

function yuvarlakTavan(deger: number) {
  if (deger <= 0) return 1;
  const buyukluk = 10 ** Math.floor(Math.log10(deger));
  const adim = [1, 2, 2.5, 4, 5, 8, 10].find((aday) => aday * buyukluk >= deger) ?? 10;
  return adim * buyukluk;
}

function useOlculenGenislik() {
  const cerceveRef = useRef<HTMLDivElement>(null);
  const [genislik, genisligiAyarla] = useState(VARSAYILAN_GENISLIK);

  useEffect(() => {
    const cerceve = cerceveRef.current;
    if (!cerceve) return;
    const gozlemci = new ResizeObserver(([kayit]) => {
      if (kayit) genisligiAyarla(Math.max(280, Math.round(kayit.contentRect.width)));
    });
    gozlemci.observe(cerceve);
    return () => gozlemci.disconnect();
  }, []);

  return { cerceveRef, genislik };
}

export function CizgiGrafik({ noktalar, degerBicimle, aciklama }: CizgiGrafikOzellikleri) {
  const baslikNo = useId();
  const { cerceveRef, genislik } = useOlculenGenislik();
  const cizimGenisligi = genislik - IC_BOSLUK.sol - IC_BOSLUK.sag;
  const [etkinSira, etkinSirayiAyarla] = useState<number | null>(null);
  const tavan = yuvarlakTavan(Math.max(0, ...noktalar.map(({ deger }) => deger)));
  const sonSira = Math.max(noktalar.length - 1, 1);
  const xKonumu = (sira: number) => IC_BOSLUK.sol + (sira / sonSira) * cizimGenisligi;
  const yKonumu = (deger: number) => IC_BOSLUK.tepeNokta + (1 - deger / tavan) * CIZIM_YUKSEKLIGI;
  const yol = noktalar
    .map(({ deger }, sira) => `${sira === 0 ? 'M' : 'L'}${xKonumu(sira)} ${yKonumu(deger)}`)
    .join('');
  const etkin = etkinSira === null ? undefined : noktalar[etkinSira];
  const etiketAdimi = Math.max(1, Math.ceil((noktalar.length * ETIKET_GENISLIGI) / cizimGenisligi));

  const imleciIzle = (event: PointerEvent<SVGSVGElement>) => {
    const sinirlar = event.currentTarget.getBoundingClientRect();
    const katsayi = ((event.clientX - sinirlar.left) / sinirlar.width) * genislik - IC_BOSLUK.sol;
    const sira = Math.round((katsayi / cizimGenisligi) * sonSira);
    etkinSirayiAyarla(Math.min(noktalar.length - 1, Math.max(0, sira)));
  };

  const klavyeyiIzle = (event: KeyboardEvent<HTMLDivElement>) => {
    const yon = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!yon) return;
    event.preventDefault();
    etkinSirayiAyarla((guncel) => Math.min(noktalar.length - 1, Math.max(0, (guncel ?? 0) + yon)));
  };

  return (
    <div
      ref={cerceveRef}
      className="relative"
      role="slider"
      tabIndex={0}
      aria-label={aciklama}
      aria-valuemin={0}
      aria-valuemax={Math.max(noktalar.length - 1, 0)}
      aria-valuenow={etkinSira ?? 0}
      aria-valuetext={etkin ? `${etkin.etiket}: ${degerBicimle(etkin.deger)}` : 'Ok tuşlarıyla gez'}
      onKeyDown={klavyeyiIzle}
      onBlur={() => etkinSirayiAyarla(null)}
    >
      <svg
        viewBox={`0 0 ${genislik} ${YUKSEKLIK}`}
        className="h-auto w-full"
        aria-labelledby={baslikNo}
        role="img"
        onPointerMove={imleciIzle}
        onPointerLeave={() => etkinSirayiAyarla(null)}
      >
        <title id={baslikNo}>{aciklama}</title>
        {CENTIK_ORANLARI.map((katsayi) => (
          <g key={katsayi}>
            <line
              x1={IC_BOSLUK.sol}
              x2={genislik - IC_BOSLUK.sag}
              y1={yKonumu(tavan * katsayi)}
              y2={yKonumu(tavan * katsayi)}
              stroke="var(--cizgi)"
            />
            <text
              x={IC_BOSLUK.sol - 8}
              y={yKonumu(tavan * katsayi) + 4}
              textAnchor="end"
              fontSize="12"
              fill="var(--murekkep-silik)"
              className="gosterge"
            >
              {degerBicimle(tavan * katsayi)}
            </text>
          </g>
        ))}
        {noktalar.map((nokta, sira) =>
          sira % etiketAdimi === 0 ? (
            <text
              key={nokta.etiket}
              x={xKonumu(sira)}
              y={YUKSEKLIK - 8}
              textAnchor={sira === 0 ? 'start' : 'middle'}
              fontSize="12"
              fill="var(--murekkep-silik)"
              className="gosterge"
            >
              {nokta.etiket}
            </text>
          ) : null,
        )}
        <path
          d={yol}
          fill="none"
          stroke="var(--surum-isaret)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {etkin && etkinSira !== null ? (
          <g>
            <line
              x1={xKonumu(etkinSira)}
              x2={xKonumu(etkinSira)}
              y1={IC_BOSLUK.tepeNokta}
              y2={YUKSEKLIK - IC_BOSLUK.alt}
              stroke="var(--cizgi-belirgin)"
            />
            <circle
              cx={xKonumu(etkinSira)}
              cy={yKonumu(etkin.deger)}
              r="5"
              fill="var(--surum-isaret)"
              stroke="var(--yuzey)"
              strokeWidth="2"
            />
          </g>
        ) : null}
      </svg>
      {etkin ? (
        <div className="pointer-events-none absolute top-0 right-0 rounded-sm border border-cizgi-belirgin bg-yukselti px-3 py-1.5">
          <p className="altyazi">{etkin.etiket}</p>
          <p className="gosterge text-sm font-semibold">{degerBicimle(etkin.deger)}</p>
        </div>
      ) : null}
    </div>
  );
}
