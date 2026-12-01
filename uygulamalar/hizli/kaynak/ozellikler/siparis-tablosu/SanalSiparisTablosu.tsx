import {
  SiparisBasligi,
  SiparisSatiri,
  SiparisSatiriIskeleti,
} from '@/varliklar/siparis/SiparisSatiri';
import type { SiparisFiltreleri } from '@perf-lab/veri';
import { useVirtualizer } from '@tanstack/react-virtual';
import { memo, useRef } from 'react';
import { useSiparisSayfalari } from './useSiparisSayfalari';

const TAHMINI_SATIR_YUKSEKLIGI = 49;
const EK_SATIRLAR = 6;

type SanalSiparisTablosuOzellikleri = { filtreler: SiparisFiltreleri; toplam: number };

export const SanalSiparisTablosu = memo(function SanalSiparisTablosu({
  filtreler,
  toplam,
}: SanalSiparisTablosuOzellikleri) {
  const kaydirmaRef = useRef<HTMLDivElement>(null);
  const satirlar = useVirtualizer({
    count: toplam,
    getScrollElement: () => kaydirmaRef.current,
    estimateSize: () => TAHMINI_SATIR_YUKSEKLIGI,
    overscan: EK_SATIRLAR,
  });
  const gorunurSatirlar = satirlar.getVirtualItems();
  const siradakiSiparis = useSiparisSayfalari(
    filtreler,
    gorunurSatirlar.at(0)?.index ?? 0,
    gorunurSatirlar.at(-1)?.index ?? 0,
  );

  return (
    <div
      ref={kaydirmaRef}
      role="region"
      aria-label="Sipariş listesi"
      tabIndex={0}
      className="h-[30rem] overflow-auto"
    >
      <div
        role="table"
        aria-label="Siparişler"
        aria-rowcount={toplam + 1}
        className="min-w-[56rem]"
      >
        <SiparisBasligi />
        <div role="rowgroup" className="relative" style={{ height: satirlar.getTotalSize() }}>
          {gorunurSatirlar.map(({ index: sira, start: basla }) => {
            const siparis = siradakiSiparis(sira);
            return (
              <div
                key={sira}
                ref={satirlar.measureElement}
                data-index={sira}
                role="presentation"
                className="absolute inset-x-0 top-0"
                style={{ transform: `translateY(${basla}px)` }}
              >
                {siparis ? (
                  <SiparisSatiri siparis={siparis} satirSirasi={sira + 2} />
                ) : (
                  <SiparisSatiriIskeleti />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
});
