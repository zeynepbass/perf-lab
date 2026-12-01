import {
  kanalEtiketleri,
  paraBicimle,
  tarihBicimle,
  siparisDurumuEtiketleri,
  bolgeEtiketleri,
  type Siparis,
  type SiparisDurumu,
} from '@perf-lab/veri';
import { Rozet, CizimSondasi, Iskelet } from '@perf-lab/arayuz';
import { memo } from 'react';

export const siparisIzgaraStilleri =
  'grid min-w-[56rem] grid-cols-[7rem_minmax(10rem,1fr)_8rem_6rem_9rem_8rem_8rem] items-center gap-x-4 px-(--hucre-x)';

const durumTonlari: Record<SiparisDurumu, 'olumlu' | 'notr' | 'surum' | 'tehlike'> = {
  teslim: 'olumlu',
  kargoda: 'notr',
  hazirlaniyor: 'surum',
  iptal: 'tehlike',
};

export function SiparisBasligi() {
  return (
    <div
      role="row"
      className={`${siparisIzgaraStilleri} altyazi sticky top-0 z-10 border-b border-cizgi bg-yukselti py-2`}
    >
      <span role="columnheader">sipariş</span>
      <span role="columnheader">müşteri</span>
      <span role="columnheader">bölge</span>
      <span role="columnheader">kanal</span>
      <span role="columnheader">durum</span>
      <span role="columnheader" className="text-right">
        tutar
      </span>
      <span role="columnheader" className="text-right">
        tarih
      </span>
    </div>
  );
}

export function SiparisSatiriIskeleti() {
  return (
    <div
      aria-hidden="true"
      className={`${siparisIzgaraStilleri} h-[3.0625rem] border-b border-cizgi`}
    >
      <Iskelet className="col-span-full h-3" />
    </div>
  );
}

type SiparisSatiriOzellikleri = { siparis: Siparis; satirSirasi: number };

export const SiparisSatiri = memo(function SiparisSatiri({
  siparis,
  satirSirasi,
}: SiparisSatiriOzellikleri) {
  return (
    <CizimSondasi kimlik="siparis-satiri">
      <div
        role="row"
        aria-rowindex={satirSirasi}
        className={`${siparisIzgaraStilleri} border-b border-cizgi py-(--hucre-y) text-sm hover:bg-yukselti`}
      >
        <span role="cell" className="gosterge text-murekkep-soluk">
          {siparis.kimlik}
        </span>
        <span role="cell" className="truncate">
          {siparis.musteri}
        </span>
        <span role="cell">{bolgeEtiketleri[siparis.bolge]}</span>
        <span role="cell">{kanalEtiketleri[siparis.kanal]}</span>
        <span role="cell">
          <Rozet ton={durumTonlari[siparis.durum]}>{siparisDurumuEtiketleri[siparis.durum]}</Rozet>
        </span>
        <span role="cell" className="gosterge text-right">
          {paraBicimle(siparis.toplam)}
        </span>
        <span role="cell" className="gosterge text-right text-murekkep-soluk">
          {tarihBicimle(siparis.verilisZamani)}
        </span>
      </div>
    </CizimSondasi>
  );
});
