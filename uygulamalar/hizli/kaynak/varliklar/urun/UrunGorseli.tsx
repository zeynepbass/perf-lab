import type { KategoriKimligi } from '@perf-lab/veri';

const GENISLIKLER = [320, 640, 960, 1280] as const;
const YEDEK_GENISLIK = 640;

export const kartGorselBoyutlari = '(min-width: 1280px) 240px, (min-width: 768px) 33vw, 50vw';
export const anaGorselBoyutlari = '(min-width: 1024px) 55vw, 100vw';

type UrunGorseliOzellikleri = {
  kategori: KategoriKimligi;
  alt: string;
  olculer: string;
  oncelik?: boolean;
};

function gorselAdresi(kategori: KategoriKimligi, genislik: number, bicim: 'avif' | 'webp') {
  return `${import.meta.env.BASE_URL}gorseller/duyarli/${kategori}-${genislik}.${bicim}`;
}

function kaynakKumesi(kategori: KategoriKimligi, bicim: 'avif' | 'webp') {
  return GENISLIKLER.map(
    (genislik) => `${gorselAdresi(kategori, genislik, bicim)} ${genislik}w`,
  ).join(', ');
}

export function UrunGorseli({ kategori, alt, olculer, oncelik = false }: UrunGorseliOzellikleri) {
  return (
    <picture>
      <source type="image/avif" srcSet={kaynakKumesi(kategori, 'avif')} sizes={olculer} />
      <source type="image/webp" srcSet={kaynakKumesi(kategori, 'webp')} sizes={olculer} />
      <img
        src={gorselAdresi(kategori, YEDEK_GENISLIK, 'webp')}
        alt={alt}
        width={1600}
        height={1200}
        loading={oncelik ? 'eager' : 'lazy'}
        fetchPriority={oncelik ? 'high' : 'auto'}
        decoding="async"
        className="aspect-4/3 h-auto w-full bg-yukselti object-cover"
      />
    </picture>
  );
}
