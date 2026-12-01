import type { KategoriKimligi } from '@perf-lab/veri';

type UrunGorseliOzellikleri = { kategori: KategoriKimligi; alt: string };

export function UrunGorseli({ kategori, alt }: UrunGorseliOzellikleri) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}gorseller/tam/${kategori}.jpg`}
      alt={alt}
      className="w-full"
    />
  );
}
