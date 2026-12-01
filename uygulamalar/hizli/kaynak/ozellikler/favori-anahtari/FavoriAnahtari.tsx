import { favoriMiSec, favoriDegistirmeyiSec, useFavoriler } from '@/varliklar/urun/favoriler';
import { Dugme, Simge } from '@perf-lab/arayuz';

export function FavoriAnahtari({ urunKimligi }: { urunKimligi: string }) {
  const favoriMi = useFavoriler(favoriMiSec(urunKimligi));
  const degistir = useFavoriler(favoriDegistirmeyiSec);

  return (
    <Dugme niyet="birincil" aria-pressed={favoriMi} onClick={() => degistir(urunKimligi)}>
      <Simge ad="yildiz" className="size-4" />
      {favoriMi ? 'Favorilerden çıkar' : 'Favorilere ekle'}
    </Dugme>
  );
}
