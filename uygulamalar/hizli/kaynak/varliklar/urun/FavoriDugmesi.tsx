import { Simge } from '@perf-lab/arayuz';
import { favoriMiSec, favoriDegistirmeyiSec, useFavoriler } from './favoriler';

type FavoriDugmesiOzellikleri = { urunKimligi: string; urunAdi: string };

export function FavoriDugmesi({ urunKimligi, urunAdi }: FavoriDugmesiOzellikleri) {
  const favoriMi = useFavoriler(favoriMiSec(urunKimligi));
  const degistir = useFavoriler(favoriDegistirmeyiSec);

  return (
    <button
      type="button"
      aria-pressed={favoriMi}
      aria-label={`${urunAdi} favorilere ekle`}
      onClick={() => degistir(urunKimligi)}
      className="absolute top-2 right-2 grid size-9 place-items-center rounded-sm border border-cizgi bg-zemin text-murekkep-soluk transition-colors hover:text-murekkep aria-pressed:bg-surum aria-pressed:text-surum-murekkep"
    >
      <Simge ad="yildiz" className="size-4" />
    </button>
  );
}
