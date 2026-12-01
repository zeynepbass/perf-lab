import { favoriSayisiniSec, useFavoriler } from '@/varliklar/urun/favoriler';

export function FavoriSayisi() {
  const adet = useFavoriler(favoriSayisiniSec);
  if (adet === 0) return null;
  return (
    <span className="gosterge ml-auto hidden text-xs text-surum-metin lg:inline">
      {adet} favori
    </span>
  );
}
