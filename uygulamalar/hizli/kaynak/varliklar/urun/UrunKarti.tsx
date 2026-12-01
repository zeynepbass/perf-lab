import { rotalar } from '@/ortak/yapilandirma/rotalar';
import { onGetirmeIsleyicileri } from '@/ortak/yardimcilar/sayfaOnGetirme';
import { kategoriEtiketleri, paraBicimle, type Urun } from '@perf-lab/veri';
import { CizimSondasi } from '@perf-lab/arayuz';
import { memo } from 'react';
import { Link } from 'react-router';
import { FavoriDugmesi } from './FavoriDugmesi';
import { kartGorselBoyutlari, UrunGorseli } from './UrunGorseli';

type UrunKartiOzellikleri = { urun: Urun; oncelik?: boolean };

export const UrunKarti = memo(function UrunKarti({ urun, oncelik = false }: UrunKartiOzellikleri) {
  return (
    <CizimSondasi kimlik="urun-karti">
      <article className="group relative flex h-full flex-col border border-cizgi bg-yuzey transition-colors hover:border-cizgi-belirgin">
        <Link
          to={rotalar.urun(urun.kimlik)}
          className="flex flex-1 flex-col"
          {...onGetirmeIsleyicileri('urun')}
        >
          <UrunGorseli
            kategori={urun.kategori}
            alt=""
            olculer={kartGorselBoyutlari}
            oncelik={oncelik}
          />
          <span className="flex flex-1 flex-col gap-1 p-3">
            <span className="altyazi">{kategoriEtiketleri[urun.kategori]}</span>
            <span className="line-clamp-2 min-h-[2.75em] text-sm leading-snug font-medium">
              {urun.ad}
            </span>
            <span className="mt-auto flex items-baseline justify-between pt-2">
              <span className="gosterge font-semibold">{paraBicimle(urun.fiyat)}</span>
              <span className="gosterge text-xs text-murekkep-soluk">{urun.puan.toFixed(1)}/5</span>
            </span>
            <span
              className={`gosterge text-xs ${urun.stok > 0 ? 'text-olumlu-metin' : 'text-tehlike-metin'}`}
            >
              {urun.stok > 0 ? `stok ${urun.stok}` : 'tükendi'}
            </span>
          </span>
        </Link>
        <FavoriDugmesi urunKimligi={urun.kimlik} urunAdi={urun.ad} />
      </article>
    </CizimSondasi>
  );
});
