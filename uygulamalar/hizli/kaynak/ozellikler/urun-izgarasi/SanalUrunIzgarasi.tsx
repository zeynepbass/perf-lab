import { UrunKarti } from '@/varliklar/urun/UrunKarti';
import { useOgeGenisligi } from '@/ortak/yardimcilar/useOgeGenisligi';
import type { Urun } from '@perf-lab/veri';
import { useWindowVirtualizer } from '@tanstack/react-virtual';
import { memo } from 'react';
import { sutunSayisi, satirYuksekligiTahmini, IZGARA_BOSLUGU } from './izgaraGeometrisi';

const EK_SATIRLAR = 2;

type SanalUrunIzgarasiOzellikleri = { urunler: readonly Urun[] };

export const SanalUrunIzgarasi = memo(function SanalUrunIzgarasi({
  urunler,
}: SanalUrunIzgarasiOzellikleri) {
  const { ogeRef, genislik } = useOgeGenisligi<HTMLDivElement>();
  const sutunlar = sutunSayisi(genislik);
  const satirlar = useWindowVirtualizer({
    count: genislik === 0 ? 0 : Math.ceil(urunler.length / sutunlar),
    estimateSize: () => satirYuksekligiTahmini(genislik, sutunlar),
    gap: IZGARA_BOSLUGU,
    overscan: EK_SATIRLAR,
    scrollMargin: ogeRef.current?.offsetTop ?? 0,
  });

  return (
    <div
      ref={ogeRef}
      role="list"
      aria-label="Ürün listesi"
      className="relative"
      style={{ height: satirlar.getTotalSize() }}
    >
      {satirlar.getVirtualItems().map(({ key: anahtar, index: sira, start: basla }) => (
        <div
          key={anahtar}
          ref={satirlar.measureElement}
          data-index={sira}
          role="presentation"
          className="absolute inset-x-0 top-0 grid gap-2"
          style={{
            gridTemplateColumns: `repeat(${sutunlar}, minmax(0, 1fr))`,
            transform: `translateY(${basla - satirlar.options.scrollMargin}px)`,
          }}
        >
          {urunler.slice(sira * sutunlar, (sira + 1) * sutunlar).map((urun) => (
            <div key={urun.kimlik} role="listitem">
              <UrunKarti urun={urun} oncelik={sira === 0} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
});
