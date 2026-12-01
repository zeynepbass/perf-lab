import { rotalar } from '@/ortak/yapilandirma/rotalar';
import { kategoriEtiketleri, type Urun } from '@perf-lab/veri';
import { Simge, CizimSondasi } from '@perf-lab/arayuz';
import { Link } from 'react-router';
import { UrunGorseli } from './UrunGorseli';

type UrunKartiOzellikleri = {
  urun: Urun;
  favoriMi: boolean;
  favoriDegisince: () => void;
};

export function UrunKarti({ urun, favoriMi, favoriDegisince }: UrunKartiOzellikleri) {
  const fiyat = new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: 'TRY',
    maximumFractionDigits: 0,
  }).format(urun.fiyat);

  return (
    <CizimSondasi kimlik="urun-karti">
      <article className="group relative flex h-full flex-col border border-cizgi bg-yuzey transition-colors hover:border-cizgi-belirgin">
        <Link to={rotalar.urun(urun.kimlik)} className="flex flex-1 flex-col">
          <UrunGorseli kategori={urun.kategori} alt="" />
          <span className="flex flex-1 flex-col gap-1 p-3">
            <span className="altyazi">{kategoriEtiketleri[urun.kategori]}</span>
            <span className="line-clamp-2 min-h-[2.75em] text-sm leading-snug font-medium">
              {urun.ad}
            </span>
            <span className="mt-auto flex items-baseline justify-between pt-2">
              <span className="gosterge font-semibold">{fiyat}</span>
              <span className="gosterge text-xs text-murekkep-soluk">{urun.puan.toFixed(1)}/5</span>
            </span>
            <span
              className={`gosterge text-xs ${urun.stok > 0 ? 'text-olumlu-metin' : 'text-tehlike-metin'}`}
            >
              {urun.stok > 0 ? `stok ${urun.stok}` : 'tükendi'}
            </span>
          </span>
        </Link>
        <button
          type="button"
          aria-pressed={favoriMi}
          aria-label={`${urun.ad} favorilere ekle`}
          onClick={favoriDegisince}
          className="absolute top-2 right-2 grid size-9 place-items-center rounded-sm border border-cizgi bg-zemin text-murekkep-soluk transition-colors hover:text-murekkep aria-pressed:bg-surum aria-pressed:text-surum-murekkep"
        >
          <Simge ad="yildiz" className="size-4" />
        </button>
      </article>
    </CizimSondasi>
  );
}
